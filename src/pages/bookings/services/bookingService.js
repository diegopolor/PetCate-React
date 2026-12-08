import apiClient from '../../../services/apiClient';
import { providerService } from '../../../services/providerService';
import { ROLES } from '../../../utils/roles';
import { validateBookingInput } from '../utils/bookingHelpers';
import {
  BOOKING_STATUS,
  SLOT_BLOCKING_STATUSES,
  canDelete,
  getTransitionError,
  isBookingOwnedBy,
} from '../utils/bookingRules';

export const BOOKING_ERROR = {
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  VALIDATION: 'VALIDATION',
  SLOT_TAKEN: 'SLOT_TAKEN',
  NETWORK: 'NETWORK',
};

export class BookingError extends Error {
  constructor(code, fields) {
    super(code);
    this.name = 'BookingError';
    this.code = code;
    this.fields = fields;
  }
}

async function request(call) {
  try {
    const { data } = await call();
    return data;
  } catch (error) {
    if (error instanceof BookingError) throw error;
    if (error?.response?.status === 404) {
      throw new BookingError(BOOKING_ERROR.NOT_FOUND);
    }
    throw new BookingError(BOOKING_ERROR.NETWORK);
  }
}

/**
 * Filtro exacto por campo. JSON Server v1 convierte `?id=1` a número y no
 * coincide con ids de texto, por eso se usa `_where` con el operador `eq`.
 */
export const exactMatch = filters => ({
  _where: JSON.stringify(
    Object.fromEntries(
      Object.entries(filters).map(([key, value]) => [
        key,
        { eq: String(value) },
      ])
    )
  ),
});

const byNewest = (a, b) => String(b.createdAt).localeCompare(a.createdAt);
const path = (collection, id) => `/${collection}/${encodeURIComponent(id)}`;

/** Solo los datos de contacto que el proveedor necesita para atender la solicitud. */
const toOwnerContact = ({ id, name, phone, location }) => ({
  id,
  name,
  phone,
  location,
});

/**
 * Servicio de reservas sobre JSON Server. Los componentes nunca dependen de
 * Axios. Cada operación recibe el `actor` (derivado de la sesión) y valida
 * propiedad y reglas de negocio.
 *
 * NOTA: JSON Server no tiene autorización real; estas validaciones viven en
 * el cliente y son una simulación académica, no seguridad de producción.
 */
export const bookingService = {
  /** Un proveedor se enlaza con su perfil de catálogo mediante `providers.userId`. */
  async resolveActor(user) {
    const actor = {
      userId: String(user.id),
      role: user.role,
      providerId: null,
    };
    if (user.role === ROLES.PROVIDER) {
      const profiles = await request(() =>
        apiClient.get('/providers', {
          params: exactMatch({ userId: actor.userId }),
        })
      );
      actor.providerId = profiles[0]?.id ?? null;
    }
    return actor;
  },

  getByOwner(ownerId) {
    return request(() =>
      apiClient.get('/bookings', { params: exactMatch({ ownerId }) })
    );
  },

  getByProvider(providerId) {
    return request(() =>
      apiClient.get('/bookings', { params: exactMatch({ providerId }) })
    );
  },

  /** Reservas del actor, consultadas con los identificadores de su sesión. */
  async getAll(actor) {
    let bookings = [];
    if (actor.role === ROLES.OWNER) {
      bookings = await this.getByOwner(actor.userId);
    } else if (actor.providerId != null) {
      bookings = await this.getByProvider(actor.providerId);
    }
    return bookings
      .filter(booking => isBookingOwnedBy(booking, actor))
      .sort(byNewest);
  },

  async getById(id, actor) {
    const booking = await request(() => apiClient.get(path('bookings', id)));
    if (!isBookingOwnedBy(booking, actor)) {
      throw new BookingError(BOOKING_ERROR.FORBIDDEN);
    }
    return booking;
  },

  /** Horas ocupadas de un proveedor en una fecha (sin datos de terceros). */
  async getBookedSlots(providerId, date) {
    const bookings = await request(() =>
      apiClient.get('/bookings', { params: exactMatch({ providerId, date }) })
    );
    return bookings
      .filter(({ status }) => SLOT_BLOCKING_STATUSES.includes(status))
      .map(({ time }) => time);
  },

  getOwnerPets(actor) {
    return request(() =>
      apiClient.get('/pets', { params: exactMatch({ ownerId: actor.userId }) })
    );
  },

  getProviders() {
    return request(async () => ({ data: await providerService.getAll() }));
  },

  /**
   * Une cada reserva con proveedor, servicio, mascota y (solo para el
   * proveedor) contacto del propietario, sin duplicar datos en `bookings`.
   */
  async withRelations(bookings, actor) {
    if (bookings.length === 0) return [];
    const unique = key => [...new Set(bookings.map(item => item[key]))];
    const fetchEach = (collection, ids, pick = item => item) =>
      Promise.all(
        ids.map(id =>
          apiClient
            .get(path(collection, id))
            .then(({ data }) => pick(data))
            .catch(() => null)
        )
      );

    const [providers, pets, owners] = await Promise.all([
      this.getProviders(),
      fetchEach('pets', unique('petId')),
      actor.role === ROLES.PROVIDER
        ? fetchEach('users', unique('ownerId'), toOwnerContact)
        : [],
    ]);
    const find = (list, id) =>
      list.find(item => item && String(item.id) === String(id)) ?? null;

    return bookings.map(booking => {
      const provider = find(providers, booking.providerId);
      return {
        ...booking,
        provider,
        service:
          provider?.services.find(item => item.id === booking.serviceId) ??
          null,
        pet: find(pets, booking.petId),
        owner: find(owners, booking.ownerId),
      };
    });
  },

  async create(actor, input) {
    if (actor.role !== ROLES.OWNER) {
      throw new BookingError(BOOKING_ERROR.FORBIDDEN);
    }
    const errors = validateBookingInput(input);
    if (Object.keys(errors).length > 0) {
      throw new BookingError(BOOKING_ERROR.VALIDATION, errors);
    }

    const [provider, pet] = await Promise.all([
      request(() => apiClient.get(path('providers', input.providerId))),
      request(() => apiClient.get(path('pets', input.petId))),
    ]);
    if (String(pet.ownerId) !== actor.userId) {
      throw new BookingError(BOOKING_ERROR.FORBIDDEN);
    }
    if (!provider.services.some(item => item.id === input.serviceId)) {
      throw new BookingError(BOOKING_ERROR.VALIDATION, {
        serviceId: 'SERVICE_REQUIRED',
      });
    }
    const booked = await this.getBookedSlots(provider.id, input.date);
    if (booked.includes(input.time)) {
      throw new BookingError(BOOKING_ERROR.SLOT_TAKEN);
    }

    return request(() =>
      apiClient.post('/bookings', {
        ownerId: actor.userId,
        providerId: String(provider.id),
        petId: String(pet.id),
        serviceId: input.serviceId,
        date: input.date,
        time: input.time,
        note: (input.note ?? '').trim(),
        status: BOOKING_STATUS.PENDING,
        createdAt: new Date().toISOString(),
      })
    );
  },

  async updateStatus(id, nextStatus, actor) {
    const booking = await this.getById(id, actor);
    const reason = getTransitionError(booking, nextStatus, actor);
    if (reason) throw new BookingError(reason);
    return request(() =>
      apiClient.patch(path('bookings', id), { status: nextStatus })
    );
  },

  cancel(id, actor) {
    return this.updateStatus(id, BOOKING_STATUS.CANCELLED, actor);
  },

  async remove(id, actor) {
    const booking = await this.getById(id, actor);
    if (!canDelete(booking, actor)) {
      throw new BookingError(BOOKING_ERROR.FORBIDDEN);
    }
    await request(() => apiClient.delete(path('bookings', id)));
  },
};

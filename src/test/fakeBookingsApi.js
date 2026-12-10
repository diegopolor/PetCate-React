const notFound = () =>
  Object.assign(new Error('Not Found'), { response: { status: 404 } });

const matches = (item, params = {}) => {
  const where = params._where ? JSON.parse(params._where) : {};
  return Object.entries(where).every(
    ([key, condition]) => item[key] === condition.eq
  );
};

export const buildBookingsDb = () => ({
  users: [
    {
      id: '1',
      role: 'propietario',
      name: 'Laura Martínez',
      email: 'laura@petcare.co',
      phone: '315',
      location: 'Chapinero',
      passwordHash: 'x',
    },
    {
      id: '2',
      role: 'proveedor',
      name: 'Dr. Carlos',
      email: 'carlos@petcare.co',
      phone: '310',
      location: 'Usaquén',
      passwordHash: 'x',
    },
    {
      id: '3',
      role: 'propietario',
      name: 'Otro Dueño',
      email: 'otro@petcare.co',
      phone: '300',
      location: 'Suba',
      passwordHash: 'x',
    },
    {
      id: '4',
      role: 'proveedor',
      name: 'Otro Proveedor',
      email: 'prov4@petcare.co',
      phone: '301',
      location: 'Suba',
      passwordHash: 'x',
    },
  ],
  providers: [
    {
      id: '1',
      userId: null,
      name: 'Spa Huellitas',
      address: 'Cra 13',
      location: 'Chapinero',
      rating: 4.9,
      reviewsCount: 38,
      services: [{ id: 'svc-1-1', name: 'Baño', price: 35000 }],
    },
    {
      id: '2',
      userId: '2',
      name: 'Clínica San Francisco',
      address: 'Av 15',
      location: 'Usaquén',
      rating: 4.8,
      reviewsCount: 52,
      services: [{ id: 'svc-2-1', name: 'Consulta', price: 45000 }],
    },
    {
      id: '4',
      userId: '4',
      name: 'Hogar Canino',
      address: 'Km 3',
      location: 'Chapinero',
      rating: 4.9,
      reviewsCount: 19,
      services: [{ id: 'svc-4-1', name: 'Pasadía', price: 38000 }],
    },
  ],
  pets: [
    {
      id: '1',
      ownerId: '1',
      name: 'Luna',
      emoji: '🐶',
      breed: 'Golden',
      size: 'Grande',
      notes: 'Nerviosa',
    },
    {
      id: '2',
      ownerId: '3',
      name: 'Rex',
      emoji: '🐶',
      breed: 'Criollo',
      size: 'Mediano',
      notes: '',
    },
  ],
  bookings: [
    {
      id: 'booking-001',
      ownerId: '1',
      providerId: '1',
      petId: '1',
      serviceId: 'svc-1-1',
      date: '2099-12-20',
      time: '10:30',
      note: 'n1',
      status: 'pending',
      createdAt: '2026-12-08T15:00:00.000Z',
    },
    {
      id: 'booking-002',
      ownerId: '1',
      providerId: '2',
      petId: '1',
      serviceId: 'svc-2-1',
      date: '2099-12-22',
      time: '09:00',
      note: 'n2',
      status: 'confirmed',
      createdAt: '2026-12-05T12:00:00.000Z',
    },
    {
      id: 'booking-003',
      ownerId: '3',
      providerId: '2',
      petId: '2',
      serviceId: 'svc-2-1',
      date: '2099-12-23',
      time: '14:30',
      note: 'n3',
      status: 'pending',
      createdAt: '2026-12-06T12:00:00.000Z',
    },
    {
      id: 'booking-004',
      ownerId: '3',
      providerId: '4',
      petId: '2',
      serviceId: 'svc-4-1',
      date: '2099-12-24',
      time: '16:00',
      note: 'n4',
      status: 'pending',
      createdAt: '2026-12-07T12:00:00.000Z',
    },
  ],
});

/**
 * Simula JSON Server en memoria sobre un cliente Axios mockeado
 * (get/post/patch/delete con filtros por query string).
 */
export function installFakeBookingsApi(apiClient, db = buildBookingsDb()) {
  const collection = url => db[url.split('/')[1]];
  const idOf = url => decodeURIComponent(url.split('/')[2]);
  const find = url => collection(url)?.find(item => item.id === idOf(url));

  apiClient.get.mockImplementation(async (url, { params } = {}) => {
    const items = collection(url);
    if (!items) throw notFound();
    if (url.split('/')[2] === undefined) {
      return { data: items.filter(item => matches(item, params)) };
    }
    const item = find(url);
    if (!item) throw notFound();
    return { data: structuredClone(item) };
  });

  apiClient.post.mockImplementation(async (url, body) => {
    const items = collection(url);
    if (!items) throw notFound();
    const name = url.split('/')[1];
    const prefix = name === 'bookings' ? 'booking' : name.replace(/s$/, '');
    const created = {
      ...body,
      id: `${prefix}-${String(items.length + 1).padStart(3, '0')}`,
    };
    items.push(created);
    return { data: created };
  });

  apiClient.patch.mockImplementation(async (url, body) => {
    const item = find(url);
    if (!item) throw notFound();
    Object.assign(item, body);
    return { data: item };
  });

  apiClient.delete.mockImplementation(async url => {
    const items = collection(url);
    const index = items.findIndex(item => item.id === idOf(url));
    if (index < 0) throw notFound();
    items.splice(index, 1);
    return { data: {} };
  });

  return db;
}

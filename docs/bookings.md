# Módulo de reservas (Bookings)

Ruta privada `/bookings`, disponible para `propietario` y `proveedor`
(política en `src/utils/routeAccess.js`). Una sola página; las vistas y
acciones dependen del rol de la sesión (`useAuth`).

> **Simulación académica:** JSON Server no tiene autorización real. El
> aislamiento por usuario y las reglas de estado se validan en el cliente
> (`bookingService` + `bookingRules`) y no constituyen seguridad de producción.

## Arquitectura (`src/pages/bookings`)

| Archivo                            | Responsabilidad                                                        |
| ---------------------------------- | ---------------------------------------------------------------------- |
| `BookingsPage.jsx`                 | Compone la página según el rol; muestra carga, errores y avisos.       |
| `components/BookingHeader`         | Encabezado y selector de vistas.                                       |
| `components/OwnerBookings`         | Vista del propietario (agendar / mis reservas).                        |
| `components/ProviderBookings`      | Vista del proveedor (KPIs, solicitudes, disponibilidad).               |
| `components/BookingForm`           | Asistente de nueva reserva (usa `useBookingForm`).                     |
| `components/BookingSummary`        | Resumen en vivo de la reserva.                                         |
| `components/BookingList` / `Card`  | Historial del propietario y tarjeta individual.                        |
| `components/BookingDetails`        | Detalle ampliado según el rol.                                         |
| `components/BookingStatus`         | Etiqueta de estado.                                                    |
| `components/ConfirmButton`         | Confirmación en dos pasos para acciones destructivas.                  |
| `components/ProviderKpis`          | Indicadores del proveedor.                                             |
| `components/ProviderRequestsTable` | Tabla de solicitudes con acciones de estado.                           |
| `components/ScheduleManager`       | Franjas de disponibilidad (solo visual, no se persiste).               |
| `hooks/useBookings`                | Carga, creación, cambios de estado, cancelación, carga/errores/avisos. |
| `hooks/useBookingForm`             | Catálogo, selección, franjas ocupadas y validación del formulario.     |
| `services/bookingService`          | Único punto HTTP (usa `src/services/apiClient.js`).                    |
| `utils/bookingRules`               | Estados, transiciones por rol, propiedad, regla de 24 h.               |
| `utils/bookingHelpers`             | Formato, textos y validación (funciones puras).                        |

Reutilizado sin cambios: `apiClient`, `providerService`, `useAuth`,
`ROLES`, `formatCOP`, `Card`, `Alert`, `EmptyState`.

## Modelo de datos (`server/db.json`)

```json
{
  "id": "booking-001",
  "ownerId": "1",
  "providerId": "1",
  "petId": "1",
  "serviceId": "svc-1-1",
  "date": "2026-12-20",
  "time": "10:30",
  "note": "Nerviosa con el ruido del secador",
  "status": "pending",
  "createdAt": "2026-12-08T15:00:00.000Z"
}
```

Relaciones:

- `ownerId` -> `users.id` (rol `propietario`). Siempre sale de la sesión.
- `providerId` -> `providers.id` (perfil de catálogo, no el usuario).
- `providers.userId` -> `users.id` (rol `proveedor`): enlaza al usuario con su
  perfil; `null` si el proveedor del catálogo no tiene cuenta.
- `petId` -> `pets.id`; `pets.ownerId` -> `users.id`.
- `serviceId` -> `providers[].services[].id`.

Cambios hechos a `db.json` (a coordinar con el responsable de autenticación):
`pets[].ownerId`, `providers[].userId`, `providers[].services[].id` y
registros de ejemplo en `bookings`. No se tocó la colección `users`.

## Endpoints

| Método | Endpoint                            | Uso                                           |
| ------ | ----------------------------------- | --------------------------------------------- |
| GET    | `/bookings`                         | Reservas del propietario o del proveedor      |
| GET    | `/bookings/:id`                     | Una reserva (se valida propiedad)             |
| POST   | `/bookings`                         | Crear (siempre `status: pending`)             |
| PATCH  | `/bookings/:id`                     | Cambiar estado                                |
| DELETE | `/bookings/:id`                     | Eliminar propias en estado cancelled/rejected |
| GET    | `/pets`, `/providers`, `/users/:id` | Datos relacionados                            |

Filtros: se usa `?_where={"ownerId":{"eq":"1"}}` (ver `exactMatch`).
JSON Server 1.0.0-beta.15 convierte `?ownerId=1` en número y no coincide con
ids de texto, por lo que `?ownerId=1` devuelve `[]`.

## Estados y transiciones

| Rol         | Desde     | Hacia               |
| ----------- | --------- | ------------------- |
| propietario | pending   | cancelled           |
| propietario | confirmed | cancelled           |
| proveedor   | pending   | confirmed, rejected |
| proveedor   | confirmed | completed           |

- Estados finales: `rejected`, `cancelled`, `completed`.
- El propietario solo cancela con al menos 24 h de anticipación.
- Un propietario nunca marca una reserva como completada.

## Limitaciones

- Textos en español fijos (no pasan por i18n).
- La disponibilidad del proveedor es solo visual.
- Un proveedor sin perfil en `providers.userId` no ve solicitudes.

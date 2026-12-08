# Autenticación y control de acceso por roles

> **Simulación académica.** JSON Server no ofrece autenticación ni autorización
> reales. Todo lo descrito aquí vive en el cliente y **no protege los datos del
> servidor**. Ver [Limitaciones de seguridad](#limitaciones-de-seguridad).

## Roles

Valores consistentes en toda la aplicación (`src/utils/roles.js`):

| Rol         | Valor         |
| ----------- | ------------- |
| Propietario | `propietario` |
| Proveedor   | `proveedor`   |

El rol se asigna en el registro según el tipo de cuenta elegido y no existe
ninguna operación para cambiarlo después. El servicio rechaza roles distintos a
los permitidos.

## Usuarios de prueba

Credenciales por defecto, definidas en `server/db.json` (la contraseña se
guarda como hash SHA-256; aquí se indica el valor en claro para pruebas).

| Rol         | Usuario (correo)                 | Contraseña    | Perfil a elegir en Login |
| ----------- | -------------------------------- | ------------- | ------------------------ |
| Propietario | `laura.martinez@petcare.co`      | `PetCare2026` | Propietario              |
| Proveedor   | `carlos.sanfrancisco@petcare.co` | `PetCare2026` | Proveedor                |

El campo "usuario" del Login es el correo electrónico. Estas credenciales son
solo para el entorno académico; no deben reutilizarse en ningún otro sistema.

## Política de acceso

Definida en `src/utils/routeAccess.js` (`ROUTE_POLICY`) y usada tanto por el
router como por el filtrado de enlaces de Navbar y Footer.

| Ruta        | Acceso                                                 |
| ----------- | ------------------------------------------------------ |
| `/`         | Pública                                                |
| `/login`    | Solo invitados (con sesión redirige al inicio del rol) |
| `/register` | Solo invitados                                         |
| `/info`     | Privada, solo `propietario`                            |
| `/bookings` | Privada, `propietario` y `proveedor`                   |
| Otras       | Redirigen a `/` (configuración existente)              |

Inicio por rol tras autenticarse: `propietario` → `/`, `proveedor` →
`/bookings?sub=provider`. Si el usuario llegó desde una ruta privada y su rol la
permite, vuelve a ella.

## Arquitectura

```text
src/
├── context/
│   ├── AuthContext.jsx        Proveedor: usuario, login, register, logout
│   ├── authContextValue.js    Objeto de contexto
│   └── useAuth.js             Hook de consumo
├── components/common/
│   ├── ProtectedRoute.jsx     Exige sesión válida
│   ├── RoleRoute.jsx          Exige uno de los roles permitidos
│   ├── GuestRoute.jsx         Solo invitados (Login/Register)
│   └── SessionLoader.jsx      Estado mientras se revalida la sesión
├── services/
│   ├── apiClient.js           Única configuración de Axios (existente)
│   ├── authService.js         Login, registro y revalidación (HTTP aquí)
│   └── authStorage.js         Persistencia del id de sesión
├── utils/
│   ├── roles.js               Constantes de rol
│   ├── routeAccess.js         Política central de acceso
│   ├── validations.js         Validadores de formularios
│   └── passwordHash.js        SHA-256 con Web Crypto
└── pages/login, pages/register  Páginas, componentes y hooks de formulario
```

Decisiones:

- **Dependency Inversion:** los componentes no conocen Axios; `AuthProvider`
  recibe `service` y `storage` por props (usado en pruebas).
- **Single Responsibility:** servicio (HTTP), contexto (estado), rutas
  (autorización), hooks (lógica de formulario) y componentes (presentación).
- **Autorización centralizada:** la protección real está en las rutas; ocultar
  enlaces es solo ayuda visual.

## Flujo de sesión

1. **Login/Registro:** `authService` consulta o crea el usuario en JSON Server;
   el contexto guarda el usuario en memoria y persiste **solo su id**
   (`localStorage` si "Mantener sesión" está marcada; `sessionStorage` si no;
   el registro mantiene la sesión).
2. **Recarga:** `AuthProvider` lee el id y llama a `GET /users/:id`. Mientras
   tanto `isLoading` es `true` y las rutas muestran `SessionLoader` (así no hay
   parpadeos ni redirecciones prematuras).
3. **Rol:** siempre proviene del registro del servidor. Editar el rol en el
   almacenamiento local no tiene efecto.
4. **Sesión inválida** (usuario inexistente o rol no válido): se limpia el
   almacenamiento y se pide autenticación. Un error de red no autentica, pero
   tampoco borra la sesión guardada.
5. **Cierre de sesión:** botón en el Navbar; limpia estado y almacenamiento.

La sesión expuesta contiene `id`, `name`, `email`, `role`, `location`,
`initials`; nunca la contraseña ni su hash.

## Estructura de `users` en `db.json`

```json
{
  "id": "1",
  "role": "propietario",
  "name": "Laura Martínez",
  "email": "laura.martinez@petcare.co",
  "phone": "315 842 9102",
  "location": "Chapinero, Bogotá",
  "passwordHash": "<sha256 hex>",
  "createdAt": "2026-01-15T10:00:00.000Z"
}
```

Los proveedores añaden `category` y `address`. Los identificadores (`id`) son
estables y deben usarse como referencia en reservas (`ownerId`, `providerId`).
Esta estructura debe acordarse con el responsable de JSON Server y de Reservas.

## Pruebas

```bash
npm test
```

Vitest + Testing Library (dev-dependencies: `vitest`, `jsdom`,
`@testing-library/react`). Los pocos accesos a HTTP se sustituyen por un JSON
Server en memoria (`src/test/fakeApi.js`); el resto del código es el real.

| Área         | Escenarios cubiertos                                                                                                                                                 |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Login        | Credenciales correctas (propietario y proveedor), contraseña incorrecta, correo inexistente, campos vacíos, correo inválido, perfil que no corresponde, error de red |
| Registro     | Éxito (ambos roles), correo duplicado, campos obligatorios, correo/contraseña/confirmación inválidos, rol asignado                                                   |
| Sesión       | Persistencia tras recargar, acceso directo a URL privada, id inexistente, rol inválido, cierre de sesión                                                             |
| Autorización | Propietario ↔ ruta de proveedor y viceversa, invitado en rutas privadas, autenticado en Login/Register, retorno a la ruta solicitada, sin bucles                     |
| Manipulación | Rol modificado en `localStorage` sin efecto; el rol del servidor prevalece                                                                                           |

Además se verificó manualmente el servicio contra un JSON Server real (login de
ambos roles, rol cruzado, correo inexistente, sesión válida/inexistente,
registro, duplicado y rol inválido).

### Checklist manual (con `npm run server` y `npm run dev`)

- [ ] Login propietario → Home; proveedor → `/bookings?sub=provider`.
- [ ] Recargar con sesión activa mantiene la sesión.
- [ ] Propietario abre `/info`: permitido. Proveedor abre `/info`: redirige.
- [ ] Sin sesión, `/bookings` envía a Login y vuelve tras autenticarse.
- [ ] Con sesión, `/login` y `/register` redirigen al inicio del rol.
- [ ] Cambiar `role` en `petcare_session` y recargar: no cambia los permisos.
- [ ] "Cerrar sesión" limpia la sesión; el botón Atrás no reabre rutas privadas.

## Limitaciones de seguridad

- JSON Server **no valida** nada: cualquiera puede llamar a la API directamente
  (leer `/users`, incluidos los hashes, o `POST` con cualquier rol). El control
  de acceso del frontend no protege datos.
- `localStorage` **no es seguro**: un usuario puede escribir el id de otro
  usuario y suplantarlo. Solo se evita que modifique su propio rol, porque este
  se revalida contra el servidor.
- El hash SHA-256 se calcula en el cliente, sin sal y sin costo computacional;
  evita guardar texto plano pero **no es una solución de producción**. Se
  requeriría un backend con bcrypt/argon2, sesiones o tokens firmados (JWT) y
  autorización en el servidor.
- Sin protección contra fuerza bruta ni expiración de sesión.
- La recuperación de contraseña es solo una simulación visual.
- Las reservas de otros usuarios (`/bookings`) no pueden aislarse sin un backend:
  el módulo de Reservas deberá filtrar por `ownerId`/`providerId`, y aun así
  sería una restricción del cliente.

## Pendiente de coordinar con el equipo

- Estructura final de `users`, `bookings` y sus referencias (`ownerId`,
  `providerId`) con los responsables de JSON Server y Reservas.
- Pantallas específicas por rol dentro de `/bookings` (vista propietario vs.
  panel de proveedor): el diseño original las resuelve con `?sub=`; hoy
  `BookingsPage` es un placeholder del otro módulo.
- Cambios compartidos introducidos por este módulo: `App.jsx` (AuthProvider),
  `MainLayout.jsx` y `Navbar.jsx` (usuario, cierre de sesión y filtrado de
  enlaces), `InfoPage.jsx`, `AppRouter.jsx` (rutas protegidas), nuevas
  dev-dependencies de pruebas y la colección `users` en `db.json`.

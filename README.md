# PetCare — Plataforma Web React + Vite

Aplicación web para la gestión y consulta de servicios relacionados con el cuidado de mascotas. Esta versión corresponde a la migración del prototipo estático HTML/CSS/JS hacia una arquitectura modular moderna en **React + Vite**, consumiendo una API REST simulada mediante **JSON Server**.

---

## Tabla de Contenidos

1. [Contexto y Alcance](#contexto-y-alcance)
2. [Stack Tecnológico](#stack-tecnológico)
3. [Requisitos Previos](#requisitos-previos)
4. [Instalación y Ejecución](#instalación-y-ejecución)
5. [Scripts Disponibles](#scripts-disponibles)
6. [Arquitectura del Proyecto](#arquitectura-del-proyecto)
7. [Rutas y Módulos](#rutas-y-módulos)
8. [API REST Simulada (`server/db.json`)](#api-rest-simulada-serverdbjson)
9. [Internacionalización (i18n)](#internacionalización-i18n)
10. [Sistema Visual y Tailwind CSS](#sistema-visual-y-tailwind-css)
11. [Principios SOLID y Convenciones](#principios-solid-y-convenciones)
12. [Calidad de Código y Git Hooks](#calidad-de-código-y-git-hooks)

---

## Contexto y Alcance

PetCare conecta propietarios de mascotas con proveedores verificados (veterinarias, peluquerías, paseadores y guarderías) y centraliza las fichas médicas y de comportamiento de cada mascota.

### Distribución de Módulos del Equipo

| Módulo                               | Estado                               | Responsabilidad                                        |
| ------------------------------------ | ------------------------------------ | ------------------------------------------------------ |
| Infraestructura, Layout, Home e Info | Implementado                         | Configuración base, componentes compartidos, Home/Info |
| Login y Register                     | Vista base reservada (`placeholder`) | Integrante responsable de Autenticación y Registro     |
| Bookings                             | Vista base reservada (`placeholder`) | Integrante responsable de Gestión de Reservas          |

---

## Stack Tecnológico

- **React 19** + **Vite 8**
- **JavaScript (ES6+)**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM 7**
- **i18next** + **react-i18next** + **i18next-browser-languagedetector** (Español `es` / Inglés `en`)
- **Axios** + **JSON Server** (API REST simulada con `server/db.json`)
- **ESLint 9** (Flat Config para React, Hooks y Refresh) + **Prettier 3**
- **Husky 9**, **lint-staged** y **Commitlint** (`@commitlint/config-conventional`)

---

## Requisitos Previos

- **Node.js** `>= 20.x` (versión fijada recomendada en `.nvmrc` y `.node-version`: `22.23.4`)
- **npm** `>= 10.x`

---

## Instalación y Ejecución

```bash
# 1. Ingresar a la carpeta del proyecto React
cd react

# 2. Instalar dependencias (configura automáticamente los hooks de Husky)
npm install

# 3. Terminal 1: iniciar la API REST simulada con JSON Server (puerto 3001)
npm run server

# 4. Terminal 2: iniciar el servidor de desarrollo de Vite (puerto 5173)
npm run dev
```

URLs por defecto:

- **Frontend (Vite):** `http://localhost:5173`
- **API REST (JSON Server):** `http://localhost:3001`

> **JSON Server es obligatorio:** Los datos de proveedores, mascotas, perfil y usuarios se leen únicamente de la API (ya no hay datos de respaldo en el código). Si deseas cambiar la URL de la API, define `VITE_API_URL` en un archivo `.env` (por ejemplo `VITE_API_URL=http://localhost:3001`). Sin `npm run server` en ejecución, Home e Info se verán vacías y el inicio de sesión mostrará un error de conexión.

### Credenciales de prueba por defecto

Definidas en `server/db.json`. El "usuario" del Login es el correo electrónico; elige en pantalla el perfil que corresponde a la cuenta.

| Rol         | Usuario (correo)                 | Contraseña    | Perfil en Login |
| ----------- | -------------------------------- | ------------- | --------------- |
| Propietario | `laura.martinez@petcare.co`      | `PetCare2026` | Propietario     |
| Proveedor   | `carlos.sanfrancisco@petcare.co` | `PetCare2026` | Proveedor       |

Solo para el entorno académico. Más detalles en [`docs/authentication.md`](docs/authentication.md).

---

## Scripts Disponibles

| Script                 | Comando                                  | Descripción                                                  |
| ---------------------- | ---------------------------------------- | ------------------------------------------------------------ |
| `npm run dev`          | `vite`                                   | Inicia el servidor de desarrollo con HMR.                    |
| `npm run server`       | `json-server --port 3001 server/db.json` | Levanta la API REST simulada en el puerto `3001`.            |
| `npm run build`        | `vite build`                             | Compila la aplicación optimizada para producción en `dist/`. |
| `npm run preview`      | `vite preview`                           | Previsualiza localmente el resultado de `dist/`.             |
| `npm run lint`         | `eslint .`                               | Ejecuta ESLint sobre el proyecto.                            |
| `npm run lint:fix`     | `eslint . --fix`                         | Corrige automáticamente reglas reparables de ESLint.         |
| `npm run format`       | `prettier --write .`                     | Formatea todos los archivos con Prettier.                    |
| `npm run format:check` | `prettier --check .`                     | Verifica el cumplimiento de formato Prettier sin modificar.  |
| `npm test`             | `vitest run`                             | Ejecuta las pruebas de autenticación y autorización.         |

---

## Arquitectura del Proyecto

```text
react/
├── public/
│   └── favicon.svg
├── server/
│   └── db.json                         # Base de datos simulada para JSON Server
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   │   ├── LanguageSwitcher.jsx    # Selector ES / EN conectado a i18next
│   │   │   ├── ModuleHeader.jsx        # Encabezado reutilizable de módulos
│   │   │   └── UserSessionBadge.jsx    # Indicador de sesión del usuario activo
│   │   ├── layout/
│   │   │   ├── Footer.jsx              # Pie de página configurable por props
│   │   │   ├── MainLayout.jsx          # Estructura principal (Navbar + Outlet + Footer)
│   │   │   └── Navbar.jsx              # Barra de navegación responsive con NavLink
│   │   └── ui/
│   │       ├── Badge.jsx               # Etiquetas visuales por variante
│   │       ├── Button.jsx              # Botón extensible por variantes (OCP)
│   │       ├── Card.jsx                # Contenedor tarjeta base
│   │       ├── EmptyState.jsx          # Estado vacío asistido
│   │       └── Modal.jsx               # Modal accesible (Escape y clic externo)
│   ├── context/
│   ├── hooks/
│   │   ├── usePets.js                  # Estado de mascotas, perfil y alta de fichas
│   │   └── useProviders.js             # Carga y filtrado multidimensional de proveedores
│   ├── i18n/
│   │   ├── index.js                    # Configuración de i18next y detector de idioma
│   │   └── locales/
│   │       ├── es.json                 # Traducciones en español (idioma base)
│   │       └── en.json                 # Traducciones en inglés
│   ├── pages/
│   │   ├── bookings/
│   │   │   └── BookingsPage.jsx        # Vista base reservada para Reservas
│   │   ├── home/
│   │   │   ├── HomePage.jsx            # Página principal de exploración
│   │   │   └── components/
│   │   │       ├── HeroSearchBanner.jsx
│   │   │       ├── QuickCategoryBar.jsx
│   │   │       ├── ProviderCard.jsx
│   │   │       └── ProviderDetailModal.jsx
│   │   ├── info/
│   │   │   ├── InfoPage.jsx            # Página de mascotas y perfil
│   │   │   └── components/
│   │   │       ├── OwnerProfileCard.jsx
│   │   │       ├── NewPetForm.jsx
│   │   │       └── PetCard.jsx
│   │   ├── login/
│   │   │   └── LoginPage.jsx           # Vista base reservada para Login
│   │   └── register/
│   │       └── RegisterPage.jsx        # Vista base reservada para Registro
│   ├── routes/
│   │   └── AppRouter.jsx               # Definición de rutas con React Router DOM
│   ├── services/
│   │   ├── apiClient.js                # Instancia configurada de Axios
│   │   ├── petService.js               # Operaciones de mascotas y perfil propietario
│   │   └── providerService.js          # Consulta de proveedores
│   ├── utils/
│   │   ├── constants.js                # Catálogos, opciones de filtros y respaldos
│   │   └── formatters.js               # Formateo de moneda COP, IDs y emojis
│   ├── App.jsx
│   ├── index.css                       # Directivas Tailwind v4 y tokens @theme
│   └── main.jsx
├── .husky/
│   ├── pre-commit                      # lint-staged + format + format:check
│   └── commit-msg                      # Validación Conventional Commits vía commitlint
├── .gitattributes                      # Normalización LF entre sistemas operativos
├── .node-version                       # Versión de Node.js (22.23.4)
├── .nvmrc                              # Versión de Node.js para nvm / fnm
├── .prettierignore
├── .prettierrc
├── commitlint.config.js
├── eslint.config.js                    # Configuración ESLint v9 Flat Config
├── index.html
├── package.json
└── README.md
```

---

## Rutas y Módulos

El enrutamiento se gestiona en `src/routes/AppRouter.jsx` dentro de `MainLayout`:

| Ruta        | Componente     | Descripción                                                        |
| ----------- | -------------- | ------------------------------------------------------------------ |
| `/`         | `HomePage`     | Exploración de proveedores, filtros combinados y modal de detalle. |
| `/home`     | Redirect → `/` | Redirección al panel principal.                                    |
| `/info`     | `InfoPage`     | Perfil del propietario, mascotas y fichas. Solo `propietario`.     |
| `/bookings` | `BookingsPage` | Reservas y panel de proveedor. Requiere sesión (ambos roles).      |
| `/login`    | `LoginPage`    | Inicio de sesión y recuperación simulada. Solo invitados.          |
| `/register` | `RegisterPage` | Registro de propietarios y proveedores. Solo invitados.            |
| `*`         | Redirect → `/` | Redirección por defecto para rutas no definidas.                   |

La política de acceso por rol (`src/utils/routeAccess.js`) es la única fuente de verdad para el router y para el filtrado de la navegación. Ver [`docs/authentication.md`](docs/authentication.md).

### Funcionalidades Migradas

- **Home (`HomePage`):**
  - Buscador multidimensional por categoría de servicio, zona/localidad y tarifa máxima.
  - Accesos rápidos por categoría con conteo total y contador dinámico de resultados filtrados.
  - Tarjetas de proveedores verificados con calificación, tarifas en COP y acceso directo a reserva (`/bookings?provider=<id>`).
  - Estado vacío asistido con restablecimiento rápido de filtros (`EmptyState`).
  - Modal detallado (`ProviderDetailModal`) con desglose de servicios, horarios, garantía de reseñas verificadas y opiniones recientes.
- **Info (`InfoPage`):**
  - Tarjeta de perfil del titular (`OwnerProfileCard`) con estado de verificación y datos de contacto.
  - Listado dinámico de fichas de mascotas (`PetCard`) con notas de comportamiento visibles para el proveedor.
  - Formulario desplegable (`NewPetForm`) para registrar nuevas mascotas, persistiendo en `server/db.json` cuando JSON Server está activo.

---

## API REST Simulada (`server/db.json`)

Endpoints disponibles al ejecutar `npm run server`:

| Método | Endpoint         | Descripción                                              |
| ------ | ---------------- | -------------------------------------------------------- |
| `GET`  | `/providers`     | Obtiene el catálogo completo de proveedores.             |
| `GET`  | `/providers/:id` | Obtiene el detalle de un proveedor específico.           |
| `GET`  | `/pets`          | Lista las mascotas registradas.                          |
| `POST` | `/pets`          | Registra una nueva ficha de mascota en `server/db.json`. |
| `GET`  | `/ownerProfile`  | Obtiene los datos del perfil del propietario.            |
| `GET`  | `/bookings`      | Colección base reservada para el módulo de citas.        |
| `GET`  | `/users?email=`  | Consulta de usuarios para el login simulado.             |
| `GET`  | `/users/:id`     | Revalida la sesión y el rol al cargar la aplicación.     |
| `POST` | `/users`         | Registra un propietario o proveedor.                     |

---

## Internacionalización (i18n)

- Implementada con `i18next` y `react-i18next` en `src/i18n/index.js`.
- Idiomas disponibles: **Español (`es`)** (por defecto) e **Inglés (`en`)**.
- El selector `LanguageSwitcher` en el `Navbar` permite alternar el idioma en tiempo real y persiste la preferencia en `localStorage` bajo la clave `petcare_language`.
- Las etiquetas de navegación, formularios, mensajes de estado vacío, modales y fichas iniciales se traducen desde `src/i18n/locales/es.json` y `src/i18n/locales/en.json`, manteniendo respaldo automático (`defaultValue`) para registros creados dinámicamente.

---

## Sistema Visual y Tailwind CSS

Los tokens del diseño original en Figma/CSS se encuentran definidos mediante `@theme` en `src/index.css`:

- **Tipografía:** `Plus Jakarta Sans` (cargada desde Google Fonts en `index.html`).
- **Paleta principal (`brand`):** Gama Teal (`#f0fdfa` a `#042f2e`, acento principal `#0d9488`).
- **Paleta de acento (`coral`):** Gama Coral (`#fff7ed` a `#c2410c`, botón CTA `#f97316`).
- **Neutros y estados:** Escalas `slate`, `emerald`, `amber` y `rose` de Tailwind CSS v4.

---

## Principios SOLID y Convenciones

- **Single Responsibility (SRP):** La lógica de estado y consumo de API vive en hooks (`useProviders`, `usePets`) y servicios (`providerService`, `petService`); los componentes se enfocan únicamente en presentación.
- **Open/Closed y Liskov (OCP/LSP):** Componentes base (`Button`, `Badge`, `Card`, `Modal`, `Navbar`, `Footer`) extensibles mediante props y variantes consistentes.
- **Interface Segregation (ISP):** Props específicas y acotadas por componente.
- **Dependency Inversion (DIP):** Los hooks y páginas consumen abstracciones de servicio (`src/services/`) desacopladas de la configuración directa de Axios (`apiClient.js`).

### Convenciones de Nombres

- **Componentes:** `PascalCase` (`Navbar.jsx`, `ProviderCard.jsx`).
- **Hooks:** `camelCase` con prefijo `use` (`useProviders.js`, `usePets.js`).
- **Servicios y utilidades:** `camelCase` (`petService.js`, `formatters.js`).
- **Constantes globales:** `UPPER_SNAKE_CASE` (`NAV_ITEMS`, `PET_SIZE_OPTIONS`).
- **Carpetas:** minúsculas (`components`, `layout`, `home`, `info`).

---

## Calidad de Código y Git Hooks

Al ejecutar `git commit` dentro de `react/`:

1. **`pre-commit`** (`.husky/pre-commit`) ejecuta:
   - `npx lint-staged`: aplica `eslint --fix` y `prettier --write` sobre archivos `*.{js,jsx}` preparados, y `prettier --write` sobre `*.{json,css,md,html}`.
   - `npm run format`: formatea el proyecto completo con Prettier.
   - `npm run format:check`: verifica que no existan archivos sin formatear.
2. **`commit-msg`** (`.husky/commit-msg`) valida el mensaje mediante `commitlint` siguiendo **Conventional Commits**.

Ejemplos de commits válidos:

- `chore: initialize vite project`
- `chore: configure eslint and prettier`
- `feat: implement navbar component`
- `feat(home): migrate home page`
- `feat(info): migrate information page`
- `feat(i18n): add multilingual support with i18next`
- `docs: update project documentation`

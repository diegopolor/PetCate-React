# PetCare — Aplicación Web React + Vite

Aplicación web para la gestión y consulta de servicios relacionados con el cuidado de mascotas, migrada desde el prototipo HTML/CSS/JS manteniendo fidelidad visual y aplicando arquitectura modular con principios SOLID.

## Stack Tecnológico

- **React 19** + **Vite**
- **JavaScript (ES6+)**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM**
- **i18next** + **react-i18next** (Internacionalización ES / EN)
- **Axios** + **JSON Server** (API REST simulada con `db.json`)
- **ESLint** (Flat Config para React y Hooks) + **Prettier**
- **Husky**, **lint-staged** y **Commitlint** (Conventional Commits)

## Requisitos Previos

- **Node.js** >= 20.x
- **npm** >= 10.x

## Instalación y Ejecución

```bash
# 1. Ingresar a la carpeta del proyecto React
cd react

# 2. Instalar dependencias (configura automáticamente los hooks de Husky)
npm install

# 3. En una terminal, iniciar la API REST simulada con JSON Server (puerto 3001)
npm run server

# 4. En otra terminal, iniciar el servidor de desarrollo de Vite
npm run dev
```

Por defecto:

- **Frontend (Vite):** `http://localhost:5173`
- **API REST (JSON Server):** `http://localhost:3001`

> **Nota:** Si deseas apuntar a otro puerto o URL para la API, define la variable de entorno `VITE_API_URL` (por ejemplo en un archivo `.env`: `VITE_API_URL=http://localhost:3001`). Si JSON Server no está en ejecución, los servicios de Home e Info usan datos de respaldo locales para permitir la visualización de la interfaz.

## Scripts Disponibles

| Script                 | Descripción                                                  |
| ---------------------- | ------------------------------------------------------------ |
| `npm run dev`          | Inicia el servidor de desarrollo de Vite.                    |
| `npm run server`       | Levanta JSON Server en el puerto `3001` usando `db.json`.    |
| `npm run build`        | Compila el proyecto para producción en `dist/`.              |
| `npm run preview`      | Sirve localmente la compilación de producción.               |
| `npm run lint`         | Ejecuta ESLint sobre todo el código fuente.                  |
| `npm run lint:fix`     | Corrige automáticamente errores de ESLint cuando es posible. |
| `npm run format`       | Formatea el proyecto con Prettier.                           |
| `npm run format:check` | Verifica que todos los archivos cumplan el formato Prettier. |

## Estructura del Proyecto

```text
react/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/          # ModuleHeader, UserSessionBadge
│   │   ├── layout/          # Navbar, Footer, MainLayout
│   │   └── ui/              # Button, Badge, Card, Modal, EmptyState
│   ├── context/
│   ├── hooks/               # useProviders, usePets
│   ├── i18n/                # Configuración i18next y diccionarios (es.json, en.json)
│   ├── pages/
│   │   ├── bookings/        # Reservado para módulo de Reservas
│   │   ├── home/            # Página Home y sus subcomponentes
│   │   ├── info/            # Página Info (Mascotas y Perfil)
│   │   ├── login/           # Reservado para módulo de Login
│   │   └── register/        # Reservado para módulo de Registro
│   ├── routes/              # AppRouter (React Router DOM)
│   ├── services/            # apiClient (Axios), providerService, petService
│   ├── utils/               # constants, formatters
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .husky/                  # pre-commit (lint-staged) y commit-msg (commitlint)
├── commitlint.config.js
├── db.json
├── eslint.config.js
├── .prettierrc
├── package.json
└── README.md
```

## Calidad de Código y Git Hooks

Al realizar un commit dentro de `react/`:

1. **`pre-commit`** ejecuta `npx lint-staged`, aplicando `eslint --fix` y `prettier --write` a los archivos preparados.
2. **`commit-msg`** valida el mensaje mediante `commitlint` siguiendo **Conventional Commits**.

Ejemplos de commits válidos:

- `chore: initialize vite project`
- `chore: configure eslint and prettier`
- `feat: implement navbar component`
- `feat(home): migrate home page`
- `feat(info): migrate information page`

# 2. Instalar dependencias (configura automáticamente los hooks de Husky)

npm install

# 3. En una terminal, iniciar la API REST simulada con JSON Server (puerto 3001)

npm run server

# 4. En otra terminal, iniciar el servidor de desarrollo de Vite

npm run dev

````

Por defecto:

- **Frontend (Vite):** `http://localhost:5173`
- **API REST (JSON Server):** `http://localhost:3001`

> **Nota:** Si deseas apuntar a otro puerto o URL para la API, define la variable de entorno `VITE_API_URL` (por ejemplo en un archivo `.env`: `VITE_API_URL=http://localhost:3001`). Si JSON Server no está en ejecución, los servicios de Home e Info usan datos de respaldo locales para permitir la visualización de la interfaz.

## Scripts Disponibles

| Script                 | Descripción                                                    |
| ---------------------- | -------------------------------------------------------------- |
| `npm run dev`          | Inicia el servidor de desarrollo de Vite.                      |
| `npm run server`       | Levanta JSON Server en el puerto `3001` usando `db.json`.      |
| `npm run build`        | Compila el proyecto para producción en `dist/`.                |
| `npm run preview`      | Sirve localmente la compilación de producción.                 |
| `npm run lint`         | Ejecuta ESLint sobre todo el código fuente.                    |
| `npm run lint:fix`     | Corrige automáticamente errores de ESLint cuando es posible.   |
| `npm run format`       | Formatea el proyecto con Prettier.                             |
| `npm run format:check` | Verifica que todos los archivos cumplan el formato Prettier.   |

## Estructura del Proyecto

```text
react/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/          # ModuleHeader, UserSessionBadge
│   │   ├── layout/          # Navbar, Footer, MainLayout
│   │   └── ui/              # Button, Badge, Card, Modal, EmptyState
│   ├── context/
│   ├── hooks/               # useProviders, usePets
│   ├── i18n/                # Configuración i18next y diccionarios (es.json, en.json)
│   ├── pages/
│   │   ├── bookings/        # Reservado para módulo de Reservas
│   │   ├── home/            # Página Home y sus subcomponentes
│   │   ├── info/            # Página Info (Mascotas y Perfil)
│   │   ├── login/           # Reservado para módulo de Login
│   │   └── register/        # Reservado para módulo de Registro
│   ├── routes/              # AppRouter (React Router DOM)
│   ├── services/            # apiClient (Axios), providerService, petService
│   ├── utils/               # constants, formatters
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .husky/                  # pre-commit (lint-staged) y commit-msg (commitlint)
├── commitlint.config.js
├── db.json
├── eslint.config.js
├── .prettierrc
├── package.json
└── README.md
````

## Calidad de Código y Git Hooks

Al realizar un commit dentro de `react/`:

1. **`pre-commit`** ejecuta `npx lint-staged`, aplicando `eslint --fix` y `prettier --write` a los archivos preparados.
2. **`commit-msg`** valida el mensaje mediante `commitlint` siguiendo **Conventional Commits**.

Ejemplos de commits válidos:

- `chore: initialize vite project`
- `chore: configure eslint and prettier`
- `feat: implement navbar component`
- `feat(home): migrate home page`
- `feat(info): migrate information page`

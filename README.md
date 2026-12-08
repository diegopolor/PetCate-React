# PetCare — Plataforma Web React + Vite

Aplicación web para la gestión y consulta de servicios relacionados con el cuidado de mascotas. Esta versión corresponde a la migración del prototipo estático HTML/CSS/JS hacia una arquitectura modular moderna en **React + Vite**, consumiendo una API REST simulada mediante **JSON Server**.

---

## Tabla de Contenidos

1. [Stack Tecnológico](#stack-tecnológico)
2. [Requisitos Previos](#requisitos-previos)
3. [Instalación y Ejecución](#instalación-y-ejecución)
4. [Scripts Disponibles](#scripts-disponibles)
5. [Arquitectura del Proyecto](#arquitectura-del-proyecto)
6. [Rutas y Módulos](#rutas-y-módulos)
7. [API REST Simulada (`server/db.json`)](#api-rest-simulada-serverdbjson)
8. [Cómo hacer commits](#cómo-hacer-commits)
9. [Cómo agregar traducciones](#cómo-agregar-traducciones)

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
# 1. Instalar dependencias (configura automáticamente los hooks de Husky)
npm install

# 2. Terminal 1: iniciar la API REST simulada con JSON Server (puerto 3001)
npm run server

# 3. Terminal 2: iniciar el servidor de desarrollo de Vite (puerto 5173)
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

## Cómo hacer commits

Los commits pasan por dos hooks de Husky (`.husky/`). Si alguno falla, el commit **no se crea**.

### 1. `pre-commit`

Se ejecuta antes de crear el commit, en este orden:

1. `npx lint-staged`: sobre los archivos preparados (`git add`) aplica `eslint --fix` y `prettier --write` a `*.{js,jsx}`, y `prettier --write` a `*.{json,css,md,html}`.
2. `npm run format`: formatea **todo** el proyecto con Prettier.
3. `npm run format:check`: falla si queda algún archivo sin formatear.

> `npm run format` puede modificar archivos que no estaban en el commit. Esos cambios quedan sin preparar; revísalos con `git status` después de commitear.

Para evitar sorpresas, antes de commitear ejecuta:

```bash
npm run lint
npm run format
npm test
git add <archivos>
```

### 2. `commit-msg`

Ejecuta `commitlint` con `@commitlint/config-conventional` (**Conventional Commits**) sobre el mensaje:

```text
<tipo>(<alcance opcional>): <descripción corta>

[cuerpo opcional, separado por una línea en blanco]
```

Reglas que valida:

- **Tipo obligatorio** y en minúscula: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- **Descripción obligatoria**, sin punto final y sin empezar en mayúscula.
- **Encabezado de máximo 100 caracteres.**
- Si hay cuerpo, debe ir separado del encabezado por una línea en blanco.

### Ejemplos válidos

```bash
git commit -m "feat(bookings): add booking creation"
git commit -m "fix(bookings): prevent unauthorized booking access"
git commit -m "refactor(bookings): extract booking service"
git commit -m "test(bookings): add booking functionality tests"
git commit -m "docs: update project documentation"
git commit -m "chore: configure eslint and prettier"
```

### Ejemplos que serán rechazados

```bash
git commit -m "Agrego reservas"            # sin tipo
git commit -m "Feat: add bookings"         # tipo en mayúscula
git commit -m "feat(bookings): Add form."  # descripción con mayúscula y punto final
```

### Flujo de ramas

- Trabaja en una rama `feature/<nombre>`; no hagas commits directos en `main` ni `develop`.
- Publícala con `git push -u origin feature/<nombre>` y abre un Pull Request.
- No uses `--no-verify` para saltarte los hooks.

---

## Cómo agregar traducciones

La internacionalización usa `i18next` + `react-i18next` (`src/i18n/index.js`). Idiomas: **español `es`** (base y respaldo) e **inglés `en`**. La preferencia se guarda en `localStorage` con la clave `petcare_language`.

### 1. Agrega la clave en **ambos** archivos

Cada texto debe existir con la misma ruta en:

- `src/i18n/locales/es.json`
- `src/i18n/locales/en.json`

```json
{
  "bookings": {
    "title": "Mis reservas"
  }
}
```

```json
{
  "bookings": {
    "title": "My bookings"
  }
}
```

Agrupa las claves por módulo o componente (`home`, `info`, `auth`, `bookings`...) y usa nombres descriptivos en `camelCase`.

### 2. Úsala en el componente

```jsx
import { useTranslation } from 'react-i18next';

export function BookingsTitle() {
  const { t } = useTranslation();
  return <h2>{t('bookings.title')}</h2>;
}
```

### 3. Casos frecuentes

- **Variables:** `"greeting": "Hola, {{name}}"` y `t('greeting', { name })`.
- **Datos que vienen de la API** (proveedores, mascotas): se traducen con claves construidas con el id y un respaldo con el valor original, para que los registros nuevos sigan mostrándose:

  ```jsx
  t(`providersData.${provider.id}.description`, {
    defaultValue: provider.description,
  });
  ```

- **Listas** (servicios, reseñas): se indexan por posición, por ejemplo `providersData.1.services.0.name`.
- **Textos con emojis o símbolos:** inclúyelos en la traducción para que cada idioma controle el texto completo.

### 4. Verifica

- Cambia el idioma con el selector ES/EN del `Navbar` y comprueba que no aparezcan claves sin traducir (se verían como `bookings.title`).
- No dejes textos fijos dentro de los componentes: toda cadena visible debe salir de `t(...)`.

### Agregar un idioma nuevo

1. Crea `src/i18n/locales/<codigo>.json` con la misma estructura que `es.json`.
2. En `src/i18n/index.js`: impórtalo, agrégalo a `resources` y a `supportedLngs`, y añade una entrada en `SUPPORTED_LANGUAGES` (`{ code, label, name }`) para que aparezca en el selector.

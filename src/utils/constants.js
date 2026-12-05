export const APP_BRAND = {
  name: 'Pet',
  highlight: 'Care',
  tag: 'MVP',
  sloganKey: 'brand.slogan',
  footerDescriptionKey: 'brand.footerDescription',
};

export const NAV_ITEMS = [
  { to: '/', labelKey: 'nav.explore', icon: '🔍', end: true },
  { to: '/info', labelKey: 'nav.info', icon: '🐾', end: false },
  { to: '/bookings', labelKey: 'nav.bookings', icon: '📅', end: false },
  { to: '/login', labelKey: 'nav.login', icon: '🔐', end: false },
];

export const FOOTER_LINKS = [
  { to: '/', labelKey: 'nav.explore' },
  { to: '/info', labelKey: 'nav.info' },
  { to: '/bookings', labelKey: 'nav.bookingsFull' },
  { to: '/login', labelKey: 'nav.login' },
];

export const DEFAULT_SESSION_USER = {
  name: 'Laura Martínez',
  roleKey: 'session.ownerRole',
  initials: 'LM',
};

export const DEFAULT_OWNER_PROFILE = {
  name: 'Laura Martínez',
  initials: 'LM',
  role: 'Propietaria · Bogotá',
  subtitle: 'Profesional independiente · 29 años',
  verified: true,
  email: 'laura.martinez@petcare.co',
  phone: '+57 315 842 9102',
  location: 'Chapinero, Bogotá',
  notifications: 'Activas (24h antes)',
};

export const SERVICE_CATEGORY_OPTIONS = [
  { value: 'ALL', labelKey: 'home.search.categories.ALL' },
  { value: 'Peluquería', labelKey: 'home.search.categories.Peluquería' },
  { value: 'Veterinaria', labelKey: 'home.search.categories.Veterinaria' },
  { value: 'Paseo', labelKey: 'home.search.categories.Paseo' },
  { value: 'Guardería', labelKey: 'home.search.categories.Guardería' },
];

export const QUICK_CATEGORIES = [
  { value: 'ALL', labelKey: 'home.quickCategories.ALL', showCount: true },
  { value: 'Peluquería', labelKey: 'home.quickCategories.Peluquería' },
  { value: 'Veterinaria', labelKey: 'home.quickCategories.Veterinaria' },
  { value: 'Paseo', labelKey: 'home.quickCategories.Paseo' },
  { value: 'Guardería', labelKey: 'home.quickCategories.Guardería' },
];

export const LOCATION_OPTIONS = [
  { value: 'ALL', labelKey: 'home.search.locations.ALL' },
  { value: 'Chapinero', labelKey: 'home.search.locations.Chapinero' },
  { value: 'Usaquén', labelKey: 'home.search.locations.Usaquén' },
  { value: 'Teusaquillo', labelKey: 'home.search.locations.Teusaquillo' },
  {
    value: 'ZonaSinResultados',
    labelKey: 'home.search.locations.ZonaSinResultados',
  },
];

export const MAX_PRICE_UNLIMITED = 999999;

export const PRICE_OPTIONS = [
  {
    value: String(MAX_PRICE_UNLIMITED),
    labelKey: 'home.search.prices.999999',
  },
  { value: '30000', labelKey: 'home.search.prices.30000' },
  { value: '40000', labelKey: 'home.search.prices.40000' },
];

export const PET_SIZE_OPTIONS = [
  {
    value: 'Pequeño (menos de 10 kg)',
    labelKey: 'info.form.sizes.small',
  },
  {
    value: 'Mediano (10 a 25 kg)',
    labelKey: 'info.form.sizes.medium',
  },
  {
    value: 'Grande (más de 25 kg)',
    labelKey: 'info.form.sizes.large',
  },
];

export const FALLBACK_PROVIDERS = [
  {
    id: '1',
    name: 'Spa Canino & Grooming Huellitas',
    category: 'Peluquería',
    badge: '✂️ Peluquería y Baño',
    location: 'Chapinero',
    address: 'Cra 13 # 54-20, Chapinero',
    rating: 4.9,
    reviewsCount: 38,
    basePrice: 35000,
    hours: 'Lunes a Viernes: 8:00 AM - 6:00 PM · Sábados: 9:00 AM - 4:00 PM',
    description:
      'Especialistas en baño hipoalergénico, corte comercial y de raza, corte de uñas y limpieza de oídos. Contamos con manejo tranquilo para mascotas nerviosas.',
    services: [
      {
        name: 'Baño Hipoalergénico + Corte de Pelaje',
        price: 35000,
        duration: '90 min',
      },
      {
        name: 'Baño Básico + Limpieza de Oídos y Uñas',
        price: 25000,
        duration: '60 min',
      },
      {
        name: 'Deslanado Especial Perros Grandes',
        price: 42000,
        duration: '90 min',
      },
    ],
    reviews: [
      {
        user: 'Laura Martínez',
        rating: '★★★★★',
        comment:
          'Excelente atención con Luna, respetaron el horario acordado y tuvieron mucho cuidado con el secador.',
      },
      {
        user: 'Camilo Rojas',
        rating: '★★★★★',
        comment: 'Precios claros desde el principio y el lugar es muy limpio.',
      },
    ],
  },
  {
    id: '2',
    name: 'Clínica Veterinaria San Francisco',
    category: 'Veterinaria',
    badge: '🩺 Atención Veterinaria',
    location: 'Usaquén',
    address: 'Av. Cra 15 # 118-45, Usaquén',
    rating: 4.8,
    reviewsCount: 52,
    basePrice: 45000,
    hours: 'Lunes a Sábado: 7:30 AM - 7:00 PM · Domingos: 9:00 AM - 2:00 PM',
    description:
      'Más de 15 años cuidando la salud de perros y gatos. Consulta médica general, vacunación, desparasitación, controles preventivos y remisión a especialistas.',
    services: [
      {
        name: 'Consulta Médica Veterinaria General',
        price: 45000,
        duration: '40 min',
      },
      {
        name: 'Aplicación de Vacuna Anual + Control',
        price: 55000,
        duration: '30 min',
      },
      {
        name: 'Valoración Preventiva y Desparasitación',
        price: 38000,
        duration: '30 min',
      },
    ],
    reviews: [
      {
        user: 'Andrea Gómez',
        rating: '★★★★★',
        comment:
          'El doctor Carlos explica cada procedimiento con mucha claridad y paciencia.',
      },
      {
        user: 'Felipe D.',
        rating: '★★★★☆',
        comment: 'Muy puntuales con la cita agendada por la plataforma.',
      },
    ],
  },
  {
    id: '3',
    name: 'Rutas & Paseos Seguros Jorge A.',
    category: 'Paseo',
    badge: '🦮 Paseo Canino',
    location: 'Teusaquillo',
    address: 'Parque Simón Bolívar / Teusaquillo',
    rating: 5.0,
    reviewsCount: 24,
    basePrice: 20000,
    hours: 'Lunes a Sábado: 6:30 AM - 5:00 PM',
    description:
      'Paseador profesional con 5 años de experiencia. Grupos reducidos clasificados por tamaño y temperamento, con envío de reporte fotográfico durante el recorrido.',
    services: [
      {
        name: 'Paseo Grupal Recreativo (60 minutos)',
        price: 20000,
        duration: '60 min',
      },
      {
        name: 'Paseo Individual Personalizado (60 minutos)',
        price: 28000,
        duration: '60 min',
      },
      {
        name: 'Visita y Acompañamiento a Domicilio',
        price: 32000,
        duration: '90 min',
      },
    ],
    reviews: [
      {
        user: 'Natalia P.',
        rating: '★★★★★',
        comment:
          'Me envía fotos y videos durante todo el paseo, me da total confianza.',
      },
    ],
  },
  {
    id: '4',
    name: 'Hogar Canino Campestre Mi Manada',
    category: 'Guardería',
    badge: '🏡 Cuidado Temporal',
    location: 'Chapinero',
    address: 'Vía La Calera Km 3 · Recogida en Chapinero',
    rating: 4.9,
    reviewsCount: 19,
    basePrice: 38000,
    hours: 'Lunes a Domingo: 6:30 AM - 6:30 PM',
    description:
      'Día de sol, guardería diurna y hospedaje temporal libre de jaulas con supervisión permanente y zonas verdes seguras.',
    services: [
      {
        name: 'Día de Guardería Recreacional (Pasadía)',
        price: 38000,
        duration: '8 horas',
      },
      {
        name: 'Cuidado Temporal Fin de Semana (Por noche)',
        price: 55000,
        duration: '24 horas',
      },
    ],
    reviews: [
      {
        user: 'Juan Pablo D.',
        rating: '★★★★★',
        comment:
          'Tienen muy bien registradas las rutinas de alimentación y cuidado.',
      },
    ],
  },
];

export const FALLBACK_PETS = [
  {
    id: '1',
    name: 'Luna',
    emoji: '🐶',
    breed: 'Perro · Golden Retriever · 3 años',
    size: 'Grande (28 kg)',
    status: 'Vacunas al día',
    notes:
      'Sociable con otros animales, pero se pone nerviosa con el ruido fuerte del secador.',
  },
  {
    id: '2',
    name: 'Milo',
    emoji: '🐱',
    breed: 'Gato · Doméstico Pelo Corto · 2 años',
    size: 'Pequeño (4.2 kg)',
    status: 'Control al día',
    notes:
      'Tímido con personas desconocidas durante los primeros minutos de consulta.',
  },
];

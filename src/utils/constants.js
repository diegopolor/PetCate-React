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

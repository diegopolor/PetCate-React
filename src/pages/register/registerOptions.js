import { ROLES } from '../../utils/roles';

export const ACCOUNT_TYPES = [
  { value: ROLES.OWNER, icon: '🐶' },
  { value: ROLES.PROVIDER, icon: '🏪' },
];

export const LOCATION_OPTIONS = [
  'Chapinero, Bogotá',
  'Usaquén, Bogotá',
  'Teusaquillo, Bogotá',
  'Suba, Bogotá',
  'Kennedy, Bogotá',
];

export const PROVIDER_CATEGORIES = [
  {
    value: 'Clínica Veterinaria',
    labelKey: 'auth.register.form.categories.clinic',
  },
  {
    value: 'Peluquería y Baño Canino/Felino',
    labelKey: 'auth.register.form.categories.grooming',
  },
  {
    value: 'Paseador Profesional',
    labelKey: 'auth.register.form.categories.walker',
  },
  {
    value: 'Guardería / Cuidado Temporal',
    labelKey: 'auth.register.form.categories.daycare',
  },
];

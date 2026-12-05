export const ROLES = {
  OWNER: 'propietario',
  PROVIDER: 'proveedor',
};

export const ROLE_VALUES = Object.values(ROLES);

export const isValidRole = role => ROLE_VALUES.includes(role);

const STORAGE_KEY = 'petcare_session';

/**
 * Persistencia de la sesión simulada. Solo guarda el identificador del usuario:
 * el nombre y, sobre todo, el rol se obtienen siempre de JSON Server al cargar,
 * por lo que editar el almacenamiento local no concede privilegios.
 *
 * "Mantener sesión" usa localStorage; de lo contrario vive solo en la pestaña.
 * LIMITACIÓN: no es autenticación segura; cualquiera puede escribir un id válido.
 */
export const authStorage = {
  load() {
    try {
      const raw =
        localStorage.getItem(STORAGE_KEY) ||
        sessionStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed?.userId ? { userId: String(parsed.userId) } : null;
    } catch {
      return null;
    }
  },

  save(userId, remember) {
    this.clear();
    const target = remember ? localStorage : sessionStorage;
    target.setItem(STORAGE_KEY, JSON.stringify({ userId: String(userId) }));
  },

  clear() {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
  },
};

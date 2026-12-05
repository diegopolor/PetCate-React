const STORAGE_KEY = 'petcare_session';

/**
 * Persistencia de la sesión simulada. "Mantener sesión" usa localStorage;
 * de lo contrario la sesión vive solo durante la pestaña (sessionStorage).
 */
export const authStorage = {
  load() {
    try {
      const raw =
        localStorage.getItem(STORAGE_KEY) ||
        sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  save(sessionUser, remember) {
    this.clear();
    const target = remember ? localStorage : sessionStorage;
    target.setItem(STORAGE_KEY, JSON.stringify(sessionUser));
  },

  clear() {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
  },
};

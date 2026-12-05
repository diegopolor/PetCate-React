import apiClient from './apiClient';
import { FALLBACK_PROVIDERS } from '../utils/constants';

/**
 * Servicio de acceso a datos de proveedores.
 * Consume JSON Server y usa respaldo local si la API no está en ejecución.
 */
export const providerService = {
  async getAll() {
    try {
      const { data } = await apiClient.get('/providers');
      return Array.isArray(data) ? data : FALLBACK_PROVIDERS;
    } catch {
      return FALLBACK_PROVIDERS;
    }
  },

  async getById(id) {
    try {
      const { data } = await apiClient.get(`/providers/${id}`);
      return data;
    } catch {
      return (
        FALLBACK_PROVIDERS.find(
          provider => String(provider.id) === String(id)
        ) || null
      );
    }
  },
};

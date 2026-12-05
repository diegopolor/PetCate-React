import apiClient from './apiClient';

/**
 * Servicio de acceso a datos de proveedores.
 * La fuente de verdad es JSON Server; los errores se propagan al llamador.
 */
export const providerService = {
  async getAll() {
    const { data } = await apiClient.get('/providers');
    return data;
  },

  async getById(id) {
    const { data } = await apiClient.get(`/providers/${id}`);
    return data;
  },
};

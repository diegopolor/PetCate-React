import apiClient from './apiClient';
import { exactMatch } from '../utils/exactMatch';
import { resolvePetEmoji } from '../utils/formatters';

/**
 * Servicio de acceso a datos de mascotas y perfil del propietario.
 * La fuente de verdad es JSON Server; los errores se propagan al llamador.
 */
export const petService = {
  async getAll() {
    const { data } = await apiClient.get('/pets');
    return data;
  },

  async getByOwner(ownerId) {
    const { data } = await apiClient.get('/pets', {
      params: exactMatch({ ownerId }),
    });
    return data;
  },

  async create(petPayload, ownerId) {
    const resolvedOwnerId = ownerId ?? petPayload.ownerId;
    if (resolvedOwnerId == null || String(resolvedOwnerId).trim() === '') {
      throw new Error('OWNER_ID_REQUIRED');
    }

    const newPet = {
      ownerId: String(resolvedOwnerId),
      name: petPayload.name.trim(),
      emoji: resolvePetEmoji(petPayload.breed),
      breed: petPayload.breed.trim(),
      size: petPayload.size,
      status: 'Ficha activa',
      notes: petPayload.notes.trim(),
    };

    const { data } = await apiClient.post('/pets', newPet);
    return data;
  },

  async getOwnerProfile() {
    const { data } = await apiClient.get('/ownerProfile');
    return data;
  },
};

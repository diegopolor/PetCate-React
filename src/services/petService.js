import apiClient from './apiClient';
import { DEFAULT_OWNER_PROFILE, FALLBACK_PETS } from '../utils/constants';
import { resolvePetEmoji } from '../utils/formatters';

/**
 * Servicio de acceso a datos de mascotas y perfil del propietario.
 * Consume JSON Server y usa respaldo local si la API no está en ejecución.
 */
export const petService = {
  async getAll() {
    try {
      const { data } = await apiClient.get('/pets');
      return Array.isArray(data) ? data : FALLBACK_PETS;
    } catch {
      return FALLBACK_PETS;
    }
  },

  async create(petPayload) {
    const newPet = {
      name: petPayload.name.trim(),
      emoji: resolvePetEmoji(petPayload.breed),
      breed: petPayload.breed.trim(),
      size: petPayload.size,
      status: 'Ficha activa',
      notes: petPayload.notes.trim(),
    };

    try {
      const { data } = await apiClient.post('/pets', newPet);
      return data;
    } catch {
      return {
        ...newPet,
        id: String(Date.now()),
      };
    }
  },

  async getOwnerProfile() {
    try {
      const { data } = await apiClient.get('/ownerProfile');
      return data || DEFAULT_OWNER_PROFILE;
    } catch {
      return DEFAULT_OWNER_PROFILE;
    }
  },
};

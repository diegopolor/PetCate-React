import { useCallback, useEffect, useState } from 'react';
import { petService } from '../services/petService';
import { DEFAULT_OWNER_PROFILE, FALLBACK_PETS } from '../utils/constants';

/**
 * Hook que gestiona el perfil del propietario, la lista de mascotas y su registro.
 */
export function usePets() {
  const [pets, setPets] = useState(FALLBACK_PETS);
  const [ownerProfile, setOwnerProfile] = useState(DEFAULT_OWNER_PROFILE);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadPetData() {
      setIsLoading(true);
      const [petsData, profileData] = await Promise.all([
        petService.getAll(),
        petService.getOwnerProfile(),
      ]);

      if (isMounted) {
        setPets(petsData);
        setOwnerProfile(profileData);
        setIsLoading(false);
      }
    }

    loadPetData();
    return () => {
      isMounted = false;
    };
  }, []);

  const toggleForm = useCallback(() => {
    setIsFormOpen(prev => !prev);
  }, []);

  const closeForm = useCallback(() => {
    setIsFormOpen(false);
  }, []);

  const addPet = useCallback(async petPayload => {
    setIsSubmitting(true);
    try {
      const createdPet = await petService.create(petPayload);
      setPets(prev => [...prev, createdPet]);
      setIsFormOpen(false);
      return createdPet;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  return {
    pets,
    ownerProfile,
    isLoading,
    isFormOpen,
    isSubmitting,
    toggleForm,
    closeForm,
    addPet,
  };
}

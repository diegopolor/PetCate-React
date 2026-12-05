import { useCallback, useEffect, useState } from 'react';
import { petService } from '../services/petService';

/**
 * Hook que gestiona el perfil del propietario, la lista de mascotas y su registro.
 */
export function usePets() {
  const [pets, setPets] = useState([]);
  const [ownerProfile, setOwnerProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadPetData() {
      setIsLoading(true);
      try {
        const [petsData, profileData] = await Promise.all([
          petService.getAll(),
          petService.getOwnerProfile(),
        ]);
        if (isMounted) {
          setPets(petsData);
          setOwnerProfile(profileData);
        }
      } catch (err) {
        if (isMounted) setError(err);
      } finally {
        if (isMounted) setIsLoading(false);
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
    error,
    isFormOpen,
    isSubmitting,
    toggleForm,
    closeForm,
    addPet,
  };
}

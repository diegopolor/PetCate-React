import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/useAuth';
import { petService } from '../services/petService';

/**
 * Hook que gestiona el perfil del propietario, la lista de mascotas y su registro.
 */
export function usePets() {
  const { user } = useAuth();
  const [pets, setPets] = useState([]);
  const [isLoading, setIsLoading] = useState(() => Boolean(user?.id));
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const ownerProfile = useMemo(() => {
    if (!user) return null;
    return {
      name: user.name,
      initials: user.initials,
      roleKey: user.roleKey,
      subtitle: user.location || '',
      verified: true,
      email: user.email,
      phone: user.phone || '—',
      location: user.location || '—',
      notifications: 'Activas (24h antes)',
    };
  }, [user]);

  useEffect(() => {
    if (!user?.id) return undefined;

    let isMounted = true;

    async function loadPetData() {
      setIsLoading(true);
      setError(null);
      try {
        const petsData = await petService.getByOwner(user.id);
        if (isMounted) {
          setPets(petsData);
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
  }, [user?.id]);

  const toggleForm = useCallback(() => {
    setIsFormOpen(prev => !prev);
  }, []);

  const closeForm = useCallback(() => {
    setIsFormOpen(false);
  }, []);

  const addPet = useCallback(
    async petPayload => {
      setIsSubmitting(true);
      try {
        const createdPet = await petService.create(petPayload, user?.id);
        setPets(prev => [...prev, createdPet]);
        setIsFormOpen(false);
        return createdPet;
      } finally {
        setIsSubmitting(false);
      }
    },
    [user?.id]
  );

  return {
    pets: user?.id ? pets : [],
    ownerProfile,
    isLoading: user?.id ? isLoading : false,
    error,
    isFormOpen,
    isSubmitting,
    toggleForm,
    closeForm,
    addPet,
  };
}

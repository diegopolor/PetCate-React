import { ModuleHeader } from '../../components/common/ModuleHeader';
import { Button } from '../../components/ui/Button';
import { usePets } from '../../hooks/usePets';
import { NewPetForm } from './components/NewPetForm';
import { OwnerProfileCard } from './components/OwnerProfileCard';
import { PetCard } from './components/PetCard';

/**
 * Página de gestión de perfil del propietario y fichas de mascotas.
 */
export function InfoPage() {
  const {
    pets,
    ownerProfile,
    isLoading,
    isFormOpen,
    isSubmitting,
    toggleForm,
    closeForm,
    addPet,
  } = usePets();

  return (
    <section className="animate-fade-in">
      <ModuleHeader
        padded
        tag="Mi Cuenta"
        title="Mis Mascotas y Perfil"
        description="Registra el tamaño, comportamiento y antecedentes de tus mascotas para que el proveedor las conozca antes de la cita."
        action={
          <Button
            variant="cardPrimary"
            onClick={toggleForm}
            className="px-5 py-3 text-[13px] gap-2"
          >
            <span>＋</span> Registrar Nueva Mascota
          </Button>
        }
      />

      <NewPetForm
        isOpen={isFormOpen}
        isSubmitting={isSubmitting}
        onCancel={closeForm}
        onSubmit={addPet}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4">
          <OwnerProfileCard profile={ownerProfile} />
        </div>

        <div className="lg:col-span-8">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[1, 2].map(item => (
                <div
                  key={item}
                  className="h-56 rounded-3xl bg-white border border-slate-200 p-6 animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pets.map(pet => (
                <PetCard key={pet.id} pet={pet} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

import { useTranslation } from 'react-i18next';
import { ModuleHeader } from '../../components/common/ModuleHeader';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { usePets } from '../../hooks/usePets';
import { NewPetForm } from './components/NewPetForm';
import { OwnerProfileCard } from './components/OwnerProfileCard';
import { PetCard } from './components/PetCard';

/**
 * Página de gestión de perfil del propietario y fichas de mascotas.
 */
export function InfoPage() {
  const { t } = useTranslation();
  const {
    pets,
    ownerProfile,
    isLoading,
    error,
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
        tag={t('info.header.tag')}
        title={t('info.header.title')}
        description={t('info.header.description')}
        action={
          <Button
            variant="cardPrimary"
            onClick={toggleForm}
            className="px-5 py-3 text-[13px] gap-2"
          >
            <span>＋</span> {t('info.header.addButton')}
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
          {ownerProfile ? <OwnerProfileCard profile={ownerProfile} /> : null}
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
          ) : error ? (
            <Alert variant="error">{t('info.empty.error')}</Alert>
          ) : pets.length === 0 ? (
            <EmptyState
              icon="🐾"
              title={t('info.empty.title')}
              description={t('info.empty.description')}
              action={
                <Button
                  variant="cardPrimary"
                  onClick={toggleForm}
                  className="px-5 py-3 text-[13px]"
                >
                  {t('info.empty.action')}
                </Button>
              }
            />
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

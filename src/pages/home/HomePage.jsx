import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { useProviders } from '../../hooks/useProviders';
import { HeroSearchBanner } from './components/HeroSearchBanner';
import { ProviderCard } from './components/ProviderCard';
import { ProviderDetailModal } from './components/ProviderDetailModal';
import { QuickCategoryBar } from './components/QuickCategoryBar';

/**
 * Página principal de exploración y comparación de servicios PetCare.
 */
export function HomePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    filteredProviders,
    totalCount,
    filters,
    isLoading,
    updateFilter,
    selectCategory,
    resetFilters,
  } = useProviders();

  const [selectedProvider, setSelectedProvider] = useState(null);

  function handleBookProvider(providerId) {
    navigate(`/bookings?provider=${providerId}`);
  }

  return (
    <section className="animate-fade-in">
      <HeroSearchBanner filters={filters} onFilterChange={updateFilter} />

      <QuickCategoryBar
        selectedCategory={filters.category}
        onSelectCategory={selectCategory}
        totalCount={totalCount}
        resultsCount={filteredProviders.length}
      />

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2].map(item => (
            <div
              key={item}
              className="h-60 rounded-3xl bg-white border border-slate-200 p-6 animate-pulse"
            />
          ))}
        </div>
      ) : filteredProviders.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProviders.map(provider => (
            <ProviderCard
              key={provider.id}
              provider={provider}
              onViewDetails={setSelectedProvider}
              onBook={handleBookProvider}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="🔎"
          title={t('home.empty.title')}
          description={t('home.empty.description')}
          action={
            <Button
              variant="cardPrimary"
              className="px-6 py-3 text-sm"
              onClick={resetFilters}
            >
              {t('home.empty.resetButton')}
            </Button>
          }
        />
      )}

      <ProviderDetailModal
        provider={selectedProvider}
        onClose={() => setSelectedProvider(null)}
        onBook={handleBookProvider}
      />
    </section>
  );
}

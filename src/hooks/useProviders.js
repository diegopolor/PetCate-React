import { useCallback, useEffect, useMemo, useState } from 'react';
import { providerService } from '../services/providerService';
import { FALLBACK_PROVIDERS, MAX_PRICE_UNLIMITED } from '../utils/constants';

const INITIAL_FILTERS = {
  category: 'ALL',
  location: 'ALL',
  maxPrice: MAX_PRICE_UNLIMITED,
};

/**
 * Hook que encapsula la carga y el filtrado multidimensional de proveedores.
 */
export function useProviders() {
  const [providers, setProviders] = useState(FALLBACK_PROVIDERS);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadProviders() {
      setIsLoading(true);
      const data = await providerService.getAll();
      if (isMounted) {
        setProviders(data);
        setIsLoading(false);
      }
    }

    loadProviders();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProviders = useMemo(() => {
    return providers.filter(provider => {
      const matchCategory =
        filters.category === 'ALL' || provider.category === filters.category;
      const matchLocation =
        filters.location === 'ALL' || provider.location === filters.location;
      const matchPrice = Number(provider.basePrice) <= Number(filters.maxPrice);

      return matchCategory && matchLocation && matchPrice;
    });
  }, [providers, filters]);

  const updateFilter = useCallback((field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: field === 'maxPrice' ? Number(value) : value,
    }));
  }, []);

  const selectCategory = useCallback(category => {
    setFilters(prev => ({
      ...prev,
      category,
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, []);

  return {
    providers,
    filteredProviders,
    totalCount: providers.length,
    filters,
    isLoading,
    updateFilter,
    selectCategory,
    resetFilters,
  };
}

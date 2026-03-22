import { useQuery } from '@tanstack/react-query';
import { vendorsService } from '../api/services';
import { getCache, setCache, CACHE_KEYS, CACHE_TTL } from '../utils/cache';
import type { Vendor } from '../types';

export function useVendors() {
  return useQuery<Vendor[]>({
    queryKey: ['vendors'],
    queryFn: async () => {
      const response = await vendorsService.getAll();
      await setCache(CACHE_KEYS.VENDORS, response.data, CACHE_TTL.VENDORS);
      return response.data;
    },
    initialDataUpdatedAt: 0,
    initialData: undefined,
    placeholderData: () => undefined,
    staleTime: CACHE_TTL.VENDORS,
  });
}

/**
 * Загружает начальные данные из AsyncStorage кэша.
 */
export async function prefetchVendors(): Promise<Vendor[] | undefined> {
  const cached = await getCache<Vendor[]>(CACHE_KEYS.VENDORS);
  return cached ?? undefined;
}

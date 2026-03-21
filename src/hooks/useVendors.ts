import { useQuery } from '@tanstack/react-query';
import { vendorsService } from '../api/services';
import { getCache, setCache, CACHE_KEYS, CACHE_TTL } from '../utils/cache';
import type { Vendor } from '../types';

export function useVendors() {
  return useQuery<Vendor[]>({
    queryKey: ['vendors'],
    queryFn: async () => {
      const cached = await getCache<Vendor[]>(CACHE_KEYS.VENDORS);
      if (cached) return cached;

      const data = await vendorsService.getAll();
      await setCache(CACHE_KEYS.VENDORS, data, CACHE_TTL.VENDORS);
      return data;
    },
  });
}
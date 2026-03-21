import { useQuery } from '@tanstack/react-query';
import { bannersService } from '../api/services';
import { getCache, setCache, CACHE_KEYS, CACHE_TTL } from '../utils/cache';
import type { Banner } from '../types';

export function useHeroBanners() {
  return useQuery<Banner[]>({
    queryKey: ['banners'],
    queryFn: async () => {
      const cached = await getCache<Banner[]>(CACHE_KEYS.BANNERS);
      if (cached) return cached;

      const data = await bannersService.getAll();
      await setCache(CACHE_KEYS.BANNERS, data, CACHE_TTL.BANNERS);
      return data;
    },
  });
}
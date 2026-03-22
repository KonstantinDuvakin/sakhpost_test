import { useQuery } from '@tanstack/react-query';
import { bannersService } from '../api/services';
import { getCache, setCache, CACHE_KEYS, CACHE_TTL } from '../utils/cache';
import type { Banner } from '../types';

export function useHeroBanners() {
  return useQuery<Banner[]>({
    queryKey: ['banners'],
    queryFn: async () => {
      const data = await bannersService.getAll();
      await setCache(CACHE_KEYS.BANNERS, data, CACHE_TTL.BANNERS);
      return data;
    },
    initialDataUpdatedAt: 0,
    initialData: undefined,
    placeholderData: () => undefined,
    staleTime: CACHE_TTL.BANNERS,
  });
}

/**
 * Загружает начальные данные из AsyncStorage кэша.
 * Используется как initialData для React Query.
 */
export async function prefetchBanners(): Promise<Banner[] | undefined> {
  const cached = await getCache<Banner[]>(CACHE_KEYS.BANNERS);
  return cached ?? undefined;
}

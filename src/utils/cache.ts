import AsyncStorage from '@react-native-async-storage/async-storage';

interface CacheItem<T> {
  data: T;
  expiresAt: number;
}

export async function setCache<T>(key: string, data: T, ttlMs: number): Promise<void> {
  const item: CacheItem<T> = {
    data,
    expiresAt: Date.now() + ttlMs,
  };
  await AsyncStorage.setItem(key, JSON.stringify(item));
}

export async function getCache<T>(key: string): Promise<T | null> {
  const raw = await AsyncStorage.getItem(key);
  if (!raw) return null;

  const item: CacheItem<T> = JSON.parse(raw);
  if (Date.now() > item.expiresAt) {
    await AsyncStorage.removeItem(key);
    return null;
  }

  return item.data;
}

export async function clearCache(key: string): Promise<void> {
  await AsyncStorage.removeItem(key);
}

export const CACHE_KEYS = {
  BANNERS: 'cache:banners',
  VENDORS: 'cache:vendors',
};

export const CACHE_TTL = {
  BANNERS: 5 * 60 * 1000, // 5 min
  VENDORS: 2 * 60 * 1000, // 2 min
};
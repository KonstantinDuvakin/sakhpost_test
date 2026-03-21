import { apiRequest } from './client';
import type { Banner, Vendor } from '../types';

export const bannersService = {
  getAll: () => apiRequest<Banner[]>('/banners'),
};

export const vendorsService = {
  getAll: () => apiRequest<Vendor[]>('/vendors'),
  getById: (id: string) => apiRequest<Vendor>(`/vendors/${id}`),
};
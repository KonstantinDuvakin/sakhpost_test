import { apiRequest } from './client';
import type { Banner, VendorsResponse } from '../types';

export const bannersService = {
  getAll: () => apiRequest<Banner[]>('/api/customer/ads/hero-banners'),
};

export const vendorsService = {
  getAll: () => apiRequest<VendorsResponse>('/api/vendors/filters'),
};
export interface Banner {
  id: string;
  imageUrl: string;
  title?: string;
  link?: string;
}

export interface Vendor {
  id: string;
  name: string;
  imageUrl: string;
  cuisineType: string;
  rating: number;
  reviewCount: number;
  deliveryTime: number; // minutes
  deliveryFee: number;
  minOrder: number;
  isOpen: boolean;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}
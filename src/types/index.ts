export interface BannerMedia {
  id: number;
  url: string;
  type: string;
}

export interface BannerVendor {
  general_info: {
    name: string;
  };
  legal_info: {
    inn: string;
    legal_name: string;
  };
}

export interface Banner {
  id: number;
  title: string;
  sort: number;
  deeplink: string;
  button_text: string | null;
  erid: string | null;
  inn: string | null;
  legal_name: string | null;
  media: BannerMedia;
  vendor: BannerVendor | null;
}

export interface VendorImage {
  url: string;
  url_lg: string;
}

export interface VendorSchedule {
  id: number;
  open_time: string;
  close_time: string;
  type: string;
  vendor_id: number;
  day_numbers: number[];
}

export interface Vendor {
  id: number;
  rating: string | null;
  disabled_until: string | null;
  disabled_reason: string | null;
  general_info: {
    name: string;
  };
  image: VendorImage;
  logo: VendorImage;
  schedule: VendorSchedule[];
}

export interface VendorsResponse {
  data: Vendor[];
  total: number;
}

export interface IconProps {
  size?: number;
  color?: string;
}
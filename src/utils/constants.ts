import { Dimensions } from 'react-native';

export const COLORS = {
  primary: '#FF6B00',
  secondary: '#FFA940',
  background: '#F5F5F5',
  white: '#FFFFFF',
  black: '#000000',
  text: '#1A1A1A',
  textSecondary: '#8C8C8C',
  border: '#E8E8E8',
  skeleton: '#E0E0E0',
  skeletonHighlight: '#F5F5F5',
  rating: '#FAAD14',
  error: '#FF4D4F',
  success: '#52C41A',
  disabled: '#B5B9CC',
};

export const SIZES = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const FONTS = {
  regular: 'GolosText-VF',
  medium: 'GolosText-VF',
  semiBold: 'GolosText-VF',
  bold: 'GolosText-VF',
} as const;

export const FONT_WEIGHTS = {
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
  extraBold: '800' as const,
  black: '900' as const,
};

export const FONT_SIZES = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 24,
};

export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 20,
  full: 9999,
};

export const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

import { StyleSheet, Text, TextProps } from 'react-native';
import { ReactNode } from 'react';
import { COLORS, FONTS, FONT_SIZES, FONT_WEIGHTS } from '../../utils/constants';

export type TextCategory =
  | 'h1'        // 24px bold
  | 'h2'        // 18px semiBold
  | 'h3'        // 16px semiBold
  | 'body'      // 14px regular
  | 'bodyMedium'// 14px medium
  | 'caption'   // 12px regular
  | 'label'     // 10px medium
  | 'price';    // 16px bold, primary color

type SPTextProps = TextProps & {
  category: TextCategory;
  children: ReactNode;
};

export const SPText = ({ category, children, style, ...props }: SPTextProps) => {
  return (
    <Text style={[styles[category], style]} {...props}>
      {children}
    </Text>
  );
};

const base = {
  fontFamily: FONTS.regular,
  color: COLORS.text,
};

const styles = StyleSheet.create({
  h1: {
    ...base,
    fontSize: FONT_SIZES.xxl,
    fontWeight: FONT_WEIGHTS.bold,
    lineHeight: 32,
  },
  h2: {
    ...base,
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.semiBold,
    lineHeight: 26,
  },
  h3: {
    ...base,
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.semiBold,
    lineHeight: 22,
  },
  body: {
    ...base,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.regular,
    lineHeight: 20,
  },
  bodyMedium: {
    ...base,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.medium,
    lineHeight: 20,
  },
  caption: {
    ...base,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.regular,
    lineHeight: 16,
    color: COLORS.textSecondary,
  },
  label: {
    ...base,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.medium,
    lineHeight: 14,
    color: COLORS.textSecondary,
  },
  price: {
    ...base,
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    lineHeight: 22,
    color: COLORS.primary,
  },
});
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../../utils/constants';

interface RatingProps {
  value: number;
  reviewCount?: number;
}

export function Rating({ value, reviewCount }: RatingProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.star}>★</Text>
      <Text style={styles.value}>{value.toFixed(1)}</Text>
      {reviewCount !== undefined && (
        <Text style={styles.count}>({reviewCount})</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  star: {
    color: COLORS.rating,
    fontSize: FONT_SIZES.md,
  },
  value: {
    color: COLORS.text,
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
  },
  count: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
  },
});
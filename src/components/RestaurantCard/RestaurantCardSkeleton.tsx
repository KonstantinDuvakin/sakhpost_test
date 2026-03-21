import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BORDER_RADIUS, COLORS, SPACING } from '../../utils/constants';
import { Skeleton } from '../ui/Skeleton';

export function RestaurantCardSkeleton() {
  return (
    <View style={styles.card}>
      <Skeleton width="100%" height={140} borderRadius={0} />
      <View style={styles.info}>
        <Skeleton width="70%" height={16} />
        <View style={{ height: SPACING.xs }} />
        <Skeleton width="50%" height={12} />
        <View style={{ height: SPACING.xs }} />
        <Skeleton width="40%" height={12} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  info: { padding: SPACING.sm, gap: SPACING.xs },
});
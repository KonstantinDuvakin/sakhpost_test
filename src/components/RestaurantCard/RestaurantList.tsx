import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import type { Vendor } from '../../types';
import { SPACING } from '../../utils/constants';
import { RestaurantCard } from './RestaurantCard';
import { RestaurantCardSkeleton } from './RestaurantCardSkeleton';

interface RestaurantListProps {
  vendors?: Vendor[];
  isLoading?: boolean;
  onVendorPress?: (vendor: Vendor) => void;
}

const SKELETON_COUNT = 4;

export function RestaurantList({ vendors, isLoading, onVendorPress }: RestaurantListProps) {
  if (isLoading) {
    return (
      <View style={styles.skeletonList}>
        {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <RestaurantCardSkeleton key={i} />
        ))}
      </View>
    );
  }

  return (
    <FlatList
      data={vendors}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <RestaurantCard vendor={item} onPress={onVendorPress} />
      )}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: SPACING.md, gap: SPACING.md },
  skeletonList: { padding: SPACING.md, gap: SPACING.md },
});
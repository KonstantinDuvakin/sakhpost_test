import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import type { Vendor } from '../../types';
import { SPACING } from '../../utils/constants';
import { SPText } from '../ui/SPText';
import { RestaurantCard } from './RestaurantCard';
import { RestaurantCardSkeleton } from './RestaurantCardSkeleton';
import { useVendors } from '../../hooks/useVendors';

interface RestaurantListProps {
  onVendorPress?: (vendor: Vendor) => void;
}

const SKELETON_COUNT = 4;

function ListHeader() {
  return (
    <View style={styles.header}>
      <SPText category="h2">Недалеко от вас</SPText>
    </View>
  );
}

export function RestaurantList({ onVendorPress }: RestaurantListProps) {
  const { data: vendors, isLoading } = useVendors();

  const renderItem = useCallback(
    ({ item }: { item: Vendor }) => (
      <RestaurantCard vendor={item} onPress={onVendorPress} />
    ),
    [onVendorPress],
  );

  const keyExtractor = useCallback((item: Vendor) => String(item.id), []);

  if (isLoading) {
    return (
      <View style={styles.skeletonList}>
        <ListHeader />
        {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <RestaurantCardSkeleton key={i} />
        ))}
      </View>
    );
  }

  return (
    <BottomSheetFlatList
      data={vendors}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      ListHeaderComponent={<ListHeader />}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  header: {
    paddingBottom: SPACING.xs,
  },
  list: {
    padding: SPACING.md,
    gap: SPACING.md,
  },
  skeletonList: {
    padding: SPACING.md,
    gap: SPACING.md,
  },
});

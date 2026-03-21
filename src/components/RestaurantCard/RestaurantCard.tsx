import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { Vendor } from '../../types';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../../utils/constants';
import { FavoriteButton } from '../ui/FavoriteButton';
import { Rating } from '../ui/Rating';

interface RestaurantCardProps {
  vendor: Vendor;
  onPress?: (vendor: Vendor) => void;
}

export function RestaurantCard({ vendor, onPress }: RestaurantCardProps) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={() => onPress?.(vendor)}>
      <View style={styles.imageWrapper}>
        <Image source={{ uri: vendor.imageUrl }} style={styles.image} resizeMode="cover" />
        {!vendor.isOpen && (
          <View style={styles.closedBadge}>
            <Text style={styles.closedText}>Closed</Text>
          </View>
        )}
        <View style={styles.favoriteBtn}>
          <FavoriteButton vendorId={vendor.id} />
        </View>
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{vendor.name}</Text>
        <Text style={styles.cuisine} numberOfLines={1}>{vendor.cuisineType}</Text>
        <View style={styles.meta}>
          <Rating value={vendor.rating} reviewCount={vendor.reviewCount} />
          <Text style={styles.delivery}>{vendor.deliveryTime} min</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: COLORS.black,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  imageWrapper: { height: 140 },
  image: { width: '100%', height: '100%' },
  closedBadge: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closedText: { color: COLORS.white, fontWeight: '700', fontSize: FONT_SIZES.lg },
  favoriteBtn: { position: 'absolute', top: SPACING.sm, right: SPACING.sm },
  info: { padding: SPACING.sm },
  name: { fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.text },
  cuisine: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, marginTop: 2 },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.xs,
  },
  delivery: { fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
});
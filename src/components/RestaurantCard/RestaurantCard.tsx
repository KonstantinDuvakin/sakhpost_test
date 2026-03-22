import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import type { Vendor } from '../../types';
import { BORDER_RADIUS, COLORS, FONTS, FONT_SIZES, SPACING } from '../../utils/constants';
import { FavoriteButton } from '../ui/FavoriteButton';
import { SPText } from '../ui/SPText';
import { StarIcon } from '../../assets/svg';

interface RestaurantCardProps {
  vendor: Vendor;
  onPress?: (vendor: Vendor) => void;
}

const AVATAR_SIZE = 48;

export function RestaurantCard({ vendor, onPress }: RestaurantCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => onPress?.(vendor)}
    >
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: vendor.image.url }}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.favoriteBtn}>
          <FavoriteButton vendorId={vendor.id} />
        </View>
        <View style={styles.avatar}>
          <Image
            source={{ uri: vendor.logo.url }}
            style={styles.avatarImage}
            resizeMode="cover"
          />
        </View>
      </View>

      <View style={styles.info}>
        <SPText category="h3" numberOfLines={1}>
          {vendor.general_info.name}
        </SPText>
        {vendor.rating && (
          <View style={styles.meta}>
            <StarIcon size={14} color={COLORS.rating} />
            <SPText category="bodyMedium" style={styles.rating}>
              {vendor.rating}
            </SPText>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
  },
  imageWrapper: {
    height: 193,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: BORDER_RADIUS.xxl,
  },
  favoriteBtn: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
  },
  avatar: {
    position: 'absolute',
    bottom: SPACING.sm,
    left: SPACING.sm,
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: BORDER_RADIUS.xl,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  info: {
    paddingTop: SPACING.sm,
    paddingHorizontal: SPACING.xs,
    paddingBottom: SPACING.md,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
    gap: 4,
  },
  rating: {
    color: COLORS.text,
  },
});

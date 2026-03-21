import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useFavoritesStore } from '../../store/favoritesStore';
import { COLORS } from '../../utils/constants';

interface FavoriteButtonProps {
  vendorId: string;
  size?: number;
}

export function FavoriteButton({ vendorId, size = 24 }: FavoriteButtonProps) {
  const isFavorite = useFavoritesStore((s) => s.isFavorite(vendorId));
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);

  return (
    <TouchableOpacity
      onPress={() => toggleFavorite(vendorId)}
      style={styles.button}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    >
      <Text style={[styles.icon, { fontSize: size, color: isFavorite ? COLORS.primary : COLORS.textSecondary }]}>
        {isFavorite ? '♥' : '♡'}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    lineHeight: undefined,
  },
});
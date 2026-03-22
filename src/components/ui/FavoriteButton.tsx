import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { useFavoritesStore } from '../../store/favoritesStore';
import { COLORS } from '../../utils/constants';
import { HeartIcon } from '../../assets/svg';

interface FavoriteButtonProps {
  vendorId: number;
  size?: number;
}

const BUTTON_SIZE = 32;

export function FavoriteButton({ vendorId, size = 18 }: FavoriteButtonProps) {
  const isFavorite = useFavoritesStore((s) => s.isFavorite(vendorId));
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);

  return (
    <TouchableOpacity
      onPress={() => toggleFavorite(vendorId)}
      style={styles.button}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    >
      <HeartIcon size={size} color={isFavorite ? COLORS.primary : COLORS.white} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { COLORS, SPACING } from '../../utils/constants';
import { SPText } from './SPText';
import { StarIcon } from '../../assets/svg';

interface RatingProps {
  value: string | number;
  reviewCount?: number;
}

export function Rating({ value, reviewCount }: RatingProps) {
  return (
    <View style={styles.container}>
      <StarIcon size={14} color={COLORS.rating} />
      <SPText category="bodyMedium">{String(value)}</SPText>
      {reviewCount !== undefined && (
        <SPText category="caption">({reviewCount})</SPText>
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
});

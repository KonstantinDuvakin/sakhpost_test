import React, { useRef, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { BannerItem } from './BannerItem';
import type { Banner } from '../../types';
import { COLORS, SCREEN_WIDTH, SPACING } from '../../utils/constants';

const ITEM_WIDTH = SCREEN_WIDTH - SPACING.md * 2;

interface HeroBannerCarouselProps {
  banners: Banner[];
  onBannerPress?: (banner: Banner) => void;
}

export function HeroBannerCarousel({
  banners,
  onBannerPress,
}: HeroBannerCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={banners}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <BannerItem
            banner={item}
            width={ITEM_WIDTH}
            onPress={onBannerPress}
          />
        )}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToInterval={ITEM_WIDTH + SPACING.sm}
        decelerationRate="fast"
        contentContainerStyle={styles.list}
        onMomentumScrollEnd={e => {
          const index = Math.round(
            e.nativeEvent.contentOffset.x / (ITEM_WIDTH + SPACING.sm),
          );
          setActiveIndex(index);
        }}
      />
      <View style={styles.dots}>
        {banners.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === activeIndex && styles.dotActive]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: SPACING.md },
  list: { gap: SPACING.sm },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.xs,
    marginTop: SPACING.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.border,
  },
  dotActive: {
    backgroundColor: COLORS.primary,
    width: 16,
  },
});

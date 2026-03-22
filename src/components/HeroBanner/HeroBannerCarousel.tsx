import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  View,
} from 'react-native';
import Animated, {
  cancelAnimation,
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { BannerItem } from './BannerItem';
import type { Banner } from '../../types';
import { COLORS, SCREEN_HEIGHT, SCREEN_WIDTH, SPACING } from '../../utils/constants';
import { useHeroBanners } from '../../hooks/useHeroBanners.ts';

interface HeroBannerCarouselProps {
  animatedPosition: SharedValue<number>;
  onBannerPress?: (banner: Banner) => void;
}

const ITEM_WIDTH = SCREEN_WIDTH;
const INTERVAL = 10000;
const DOT_WIDTH = 6;
const DOT_ACTIVE_WIDTH = 16;

export function HeroBannerCarousel({
  animatedPosition,
  onBannerPress,
}: HeroBannerCarouselProps) {
  const activeIndexRef = useRef(0);
  const flatListRef = useRef<FlatList>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [resetTick, setResetTick] = useState(0);

  const { data: banners, isLoading } = useHeroBanners();

  const progress = useSharedValue(0);

  const activeDotStyle = useAnimatedStyle(() => ({
    width: DOT_WIDTH + (DOT_ACTIVE_WIDTH - DOT_WIDTH) * progress.value,
  }));

  const animScaleStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      animatedPosition.value,
      [SCREEN_HEIGHT * 0.5, SCREEN_HEIGHT * 0.35],
      [1, 0.85],
      Extrapolation.CLAMP,
    );

    const translateY = interpolate(
      animatedPosition.value,
      [SCREEN_HEIGHT * 0.5, SCREEN_HEIGHT * 0.35],
      [0, 50],
      Extrapolation.CLAMP,
    );

    return { transform: [{ scale }, {translateY}] };
  });

  const onMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / ITEM_WIDTH);
    activeIndexRef.current = index;
    setActiveIndex(index);
    setResetTick(t => t + 1);
  };

  useEffect(() => {
    cancelAnimation(progress);
    progress.value = 0;
    progress.value = withTiming(1, { duration: INTERVAL });
  }, [activeIndex, progress, resetTick]);

  useEffect(() => {
    if (!banners || banners.length <= 1) return;
    const interval = setInterval(() => {
      const next = (activeIndexRef.current + 1) % banners.length;
      activeIndexRef.current = next;
      setActiveIndex(next);
      flatListRef.current?.scrollToOffset({
        offset: next * ITEM_WIDTH,
        animated: true,
      });
    }, INTERVAL);
    return () => clearInterval(interval);
  }, [banners, resetTick]);

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color={COLORS.white} />
      </View>
    );
  }

  return (
    <Animated.View style={[styles.container, animScaleStyle]}>
      <FlatList
        ref={flatListRef}
        data={banners}
        keyExtractor={item => String(item.id)}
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
        snapToInterval={ITEM_WIDTH}
        decelerationRate="fast"
        contentContainerStyle={styles.list}
        onMomentumScrollEnd={onMomentumScrollEnd}
      />
      {banners && banners.length > 0 && (
        <View style={styles.dots}>
          {banners.map((_, i) =>
            i === activeIndex ? (
              <View key={i} style={styles.dotTrack}>
                <Animated.View style={[styles.dot, styles.dotActive, activeDotStyle]} />
              </View>
            ) : (
              <View key={i} style={styles.dot} />
            ),
          )}
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: '55%',
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {},
  dots: {
    position: 'absolute',
    bottom: '10%',
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.xs,
    marginTop: SPACING.sm,
    backgroundColor: COLORS.black + "35",
    padding: 4,
    borderRadius: 100,
  },
  dotTrack: {
    width: DOT_ACTIVE_WIDTH,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.disabled,
  },
  dot: {
    width: DOT_WIDTH,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.disabled,
  },
  dotActive: {
    backgroundColor: COLORS.white,
  },
});

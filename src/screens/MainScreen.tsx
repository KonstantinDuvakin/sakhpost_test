import React, { useMemo } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { HeroBannerCarousel } from '../components/HeroBanner/HeroBannerCarousel';
import { BottomSheetContainer } from '../components/BottomSheet/BottomSheetContainer';
import { RestaurantList } from '../components/RestaurantCard/RestaurantList';
import { COLORS } from '../utils/constants';
import { useSharedValue } from 'react-native-reanimated';

export function MainScreen() {
  const snapPoints = useMemo(() => ['48%', '100%'], []);

  const animatedPosition = useSharedValue(0);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <HeroBannerCarousel animatedPosition={animatedPosition} />
      <BottomSheetContainer
        snapPoints={snapPoints}
        enableOverDrag={false}
        index={0}
        animatedPosition={animatedPosition}
      >
        <RestaurantList />
      </BottomSheetContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
});

import React, { forwardRef } from 'react';
import { StyleSheet } from 'react-native';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import type { BottomSheetProps } from '@gorhom/bottom-sheet';
import {
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  createAnimatedComponent,
  SharedValue,
} from 'react-native-reanimated';
import { BottomSheetMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { COLORS, SCREEN_HEIGHT } from '../../utils/constants.ts';

const AnimatedBSView = createAnimatedComponent(BottomSheetView);

interface BSContainerProps extends BottomSheetProps {
  animatedPosition: SharedValue<number>
}
export const BottomSheetContainer = forwardRef<
  BottomSheetMethods,
  BSContainerProps
>(({ children, snapPoints, index = 0, animatedPosition, ...props }, ref) => {
  const animatedPaddingTopStyle = useAnimatedStyle(() => {
    const paddingTop = interpolate(
      animatedPosition.value,
      [0, SCREEN_HEIGHT * 0.15],
      [SCREEN_HEIGHT * 0.1, 20],
      Extrapolation.CLAMP,
    );

    return {
      paddingTop,
    };
  });

  return (
    <BottomSheet
      ref={ref}
      snapPoints={snapPoints}
      index={index}
      animatedPosition={animatedPosition}
      enableDynamicSizing={false}
      enablePanDownToClose={false}
      enableOverDrag={false}
      backgroundStyle={styles.transparentBg}
      handleStyle={styles.handleStyle}
      style={styles.sheet}
      {...props}>
      <AnimatedBSView style={[styles.sheetContent, animatedPaddingTopStyle]}>
        {children}
      </AnimatedBSView>
    </BottomSheet>
  );
});

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  transparentBg: {
    backgroundColor: 'transparent',
  },
  sheetContent: {
    height: SCREEN_HEIGHT,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  handleStyle: {
    display: 'none',
  },
});

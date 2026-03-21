import React, { forwardRef } from 'react';
import { StyleSheet } from 'react-native';
import BottomSheet, { BottomSheetProps, BottomSheetView } from '@gorhom/bottom-sheet';
import { BORDER_RADIUS, COLORS } from '../../utils/constants';

type BottomSheetContainerProps = Omit<BottomSheetProps, 'children'> & {
  children: React.ReactNode;
};

export const BottomSheetContainer = forwardRef<BottomSheet, BottomSheetContainerProps>(
  ({ children, ...props }, ref) => {
    return (
      <BottomSheet
        ref={ref}
        backgroundStyle={styles.background}
        handleIndicatorStyle={styles.handle}
        {...props}
      >
        <BottomSheetView style={styles.content}>{children}</BottomSheetView>
      </BottomSheet>
    );
  },
);

const styles = StyleSheet.create({
  background: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
  },
  handle: {
    backgroundColor: COLORS.border,
    width: 40,
  },
  content: {
    flex: 1,
  },
});
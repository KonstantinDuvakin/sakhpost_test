import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import type { Banner } from '../../types';
import { SPText } from '../ui/SPText';
import { ChevronIcon } from '../../assets/svg';
import { COLORS } from '../../utils/constants.ts';

interface BannerItemProps {
  banner: Banner;
  width: number;
  onPress?: (banner: Banner) => void;
}

export function BannerItem({ banner, width, onPress }: BannerItemProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={[styles.container, { width }]}
      onPress={() => onPress?.(banner)}
    >
      <Image
        source={{ uri: banner.media.url }}
        style={styles.image}
        resizeMode="cover"
      />
      <LinearGradient
        colors={['transparent', COLORS.black]}
        style={styles.gradient}
      />
      {banner.title && (
        <View style={styles.overlay}>
          <SPText category="h2" style={styles.title}>
            {banner.title}
          </SPText>
          <ChevronIcon color="#FFFFFF" />
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
  },
  overlay: {
    position: 'absolute',
    bottom: '15%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 4,
  },
  title: {
    color: '#FFFFFF',
  },
});

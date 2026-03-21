import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type { Banner } from '../../types';
import { BANNER_HEIGHT, BORDER_RADIUS, COLORS } from '../../utils/constants';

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
        source={{ uri: banner.imageUrl }}
        style={styles.image}
        loadingIndicatorSource={{
          uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNR6HT_SZAzczIEeZIv5lPWlcBGl6Qw4QY9g&s',
        }}
        resizeMode="stretch"
      />
      {banner.title && (
        <View style={styles.overlay}>
          <Text style={styles.title}>{banner.title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: BANNER_HEIGHT,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    padding: 12,
  },
  title: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '700',
  },
});

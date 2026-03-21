/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { HeroBannerCarousel } from './src/components/HeroBanner/HeroBannerCarousel.tsx';
import { Banner } from './src/types';
import React from 'react';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <GestureHandlerRootView>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <AppContent />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const DATA: Banner[] = [
  {
    id: '1',
    imageUrl:
      'https://fbi.cults3d.com/uploaders/39244704/illustration-file/75f3399a-fc9c-43a2-83e8-5bbbc7276a55/E4C7EA15-7F03-4F7A-AB3B-4CCE41D1AB44.png',
    title: 'title 1',
  },
  {
    id: '2',
    imageUrl:
      'https://fbi.cults3d.com/uploaders/39244704/illustration-file/8c197905-d706-44a0-8c7e-4451c7f87542/Diseno-sin-titulo-24.png',
    title: 'title 2',
  },
  {
    id: '3',
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrfyl_KbD0uJ0x3wVgxRhXjGT8b0xrP4Zo5kOixMNcYw&s',
    title: 'title 3',
  },
];

function AppContent() {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <HeroBannerCarousel banners={DATA} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default App;

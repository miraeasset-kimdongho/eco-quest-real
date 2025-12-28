import React from 'react';
import { Stack } from 'expo-router';
import { enableScreens } from 'react-native-screens';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { EcoProvider } from '../src/state/EcoProvider';

enableScreens();

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <EcoProvider>
        <Stack screenOptions={{ headerShown: false, animation: 'fade' }} />
      </EcoProvider>
    </GestureHandlerRootView>
  );
}


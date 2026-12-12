import {
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  Outfit_700Bold,
  useFonts,
} from '@expo-google-fonts/outfit';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppBootSplash } from '@/components/ui/AppBootSplash';
import { AppearanceSync, useColors, useDarkMode } from '@/theme';

void SplashScreen.preventAutoHideAsync();

const SLIDE_FROM_RIGHT = { animation: 'slide_from_right' as const };

function RootShell() {
  const darkMode = useDarkMode();
  const c = useColors();
  const screenOptions = useMemo(
    () => ({
      headerShown: false,
      contentStyle: { backgroundColor: c.surface },
    }),
    [c.surface],
  );

  return (
    <View style={{ flex: 1, backgroundColor: c.surface }}>
      <AppearanceSync />
      <StatusBar style={darkMode ? 'light' : 'dark'} />
      <Stack screenOptions={screenOptions}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="chat/[id]" />
        <Stack.Screen name="cart" options={SLIDE_FROM_RIGHT} />
        <Stack.Screen name="orders" options={SLIDE_FROM_RIGHT} />
        <Stack.Screen name="order/[id]" options={SLIDE_FROM_RIGHT} />
        <Stack.Screen name="settings" />
        <Stack.Screen name="edit-profile" />
        <Stack.Screen name="help-feedback" />
      </Stack>
    </View>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({ Outfit_400Regular, Outfit_500Medium, Outfit_600SemiBold, Outfit_700Bold });

  useEffect(() => {
    if (loaded || error) void SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) {
    return <AppBootSplash onReady={() => void SplashScreen.hideAsync()} />;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <RootShell />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
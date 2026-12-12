import { Redirect, Stack } from 'expo-router';
import { useMemo } from 'react';

import { useStore } from '@/store';
import { useColors } from '@/theme';

export default function AuthLayout() {
  const session = useStore((s) => s.session);
  const c = useColors();
  const screenOptions = useMemo(
    () => ({ headerShown: false, contentStyle: { backgroundColor: c.surface } }),
    [c.surface],
  );
  if (session) return <Redirect href="/(tabs)/(store)" />;

  return (
    <Stack screenOptions={screenOptions}>
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="forgot-password" />
    </Stack>
  );
}
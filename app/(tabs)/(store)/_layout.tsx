import { Stack } from 'expo-router';
import { useMemo } from 'react';

import { useColors } from '@/theme';

export default function StoreLayout() {
  const c = useColors();
  const screenOptions = useMemo(
    () => ({
      headerShown: false,
      contentStyle: { backgroundColor: c.surface },
      animation: 'slide_from_right' as const,
    }),
    [c.surface],
  );
  return <Stack screenOptions={screenOptions} />;
}
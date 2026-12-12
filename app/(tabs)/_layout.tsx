import { Redirect } from 'expo-router';
import { Tabs, type BottomTabBarProps } from 'expo-router/js-tabs';
import { useCallback, useMemo } from 'react';

import { BottomNav } from '@/components/nav/BottomNav';
import { useStore } from '@/store';
import { useColors } from '@/theme';

const TAB_DISCOVER = { title: 'Discover' };
const TAB_SEARCH = { title: 'Search' };
const TAB_ASSISTANT = { title: 'Assistant' };
const TAB_PROFILE = { title: 'Profile' };

export default function TabsLayout() {
  const session = useStore((s) => s.session);
  const c = useColors();
  const screenOptions = useMemo(
    () => ({ headerShown: false, sceneStyle: { backgroundColor: c.surface } }),
    [c.surface],
  );
  const renderTabBar = useCallback((props: BottomTabBarProps) => <BottomNav {...props} />, []);
  if (!session) return <Redirect href="/(auth)/login" />;

  return (
    <Tabs tabBar={renderTabBar} screenOptions={screenOptions}>
      <Tabs.Screen name="(store)" options={TAB_DISCOVER} />
      <Tabs.Screen name="search" options={TAB_SEARCH} />
      <Tabs.Screen name="knowledge" options={TAB_ASSISTANT} />
      <Tabs.Screen name="profile" options={TAB_PROFILE} />
    </Tabs>
  );
}
import { Redirect } from 'expo-router';

import { useStore } from '@/store';

export default function Index() {
  const session = useStore((s) => s.session);
  if (!session) return <Redirect href="/(auth)/login" />;
  return <Redirect href="/(tabs)/(store)" />;
}
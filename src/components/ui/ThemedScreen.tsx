import type { ReactNode } from 'react';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { useColors } from '@/theme';

type Props = {
  children: ReactNode;
  edges?: Edge[];
};

export function ThemedScreen({ children, edges = ['top'] }: Props) {
  const c = useColors();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.surface }} edges={edges}>
      {children}
    </SafeAreaView>
  );
}
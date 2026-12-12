import { Text } from 'react-native';

import { space, type, useThemedStyles } from '@/theme';

export function SectionLabel({ children }: { children: string }) {
  const styles = useThemedStyles((c) => ({
    label: { ...type.label, color: c.slate, marginBottom: space.xs },
  }));

  return (
    <Text style={styles.label} accessibilityRole="header">
      {children}
    </Text>
  );
}
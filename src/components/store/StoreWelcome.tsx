import { Text, View } from 'react-native';

import { Avatar } from '@/components/ui';
import { useStore } from '@/store';
import { space, type, useThemedStyles } from '@/theme';

import { STORE_H_PAD } from './spacing';

export function StoreWelcome() {
  const name = useStore((s) => s.session?.name);
  const displayName = name ?? 'Guest';
  const first = name?.trim().split(/\s+/)[0];

  const styles = useThemedStyles((c) => ({
    wrap: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.md,
      paddingHorizontal: STORE_H_PAD,
      paddingTop: space.md,
    },
    copy: { flex: 1, gap: space.xs },
    title: { ...type.greeting, color: c.navy },
    sub: { ...type.body, color: c.slate },
  }));

  return (
    <View style={styles.wrap}>
      <Avatar size="lg" name={displayName} accessibilityLabel={displayName} />
      <View style={styles.copy}>
        <Text style={styles.title}>{first ? `Welcome back, ${first}` : 'Welcome'}</Text>
        <Text style={styles.sub}>
          {first
            ? 'Swipe the Season edit picks, then explore categories and the grid.'
            : 'Sign in to save your bag, or explore the demo storefront below.'}
        </Text>
      </View>
    </View>
  );
}
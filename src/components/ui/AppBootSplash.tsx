import { useRef } from 'react';
import { StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';

import { colors, font, space } from '@/theme';

type Props = {
  onReady?: () => void;
};

export function AppBootSplash({ onReady }: Props) {
  const ready = useRef(false);

  const onLayout = (_e: LayoutChangeEvent) => {
    if (ready.current) return;
    ready.current = true;
    onReady?.();
  };

  return (
    <View style={styles.container} onLayout={onLayout}>
      <View style={styles.mark} />
      <Text style={styles.caption}>
        Cise<Text style={styles.accent}>án</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.md,
  },
  mark: {
    width: 28,
    height: 28,
    backgroundColor: colors.blue,
  },
  caption: {
    fontFamily: font.bold,
    fontSize: 13,
    color: colors.navy,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  accent: { color: colors.blue },
});
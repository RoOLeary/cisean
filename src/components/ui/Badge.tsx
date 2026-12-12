import { useMemo } from 'react';
import { Text, View } from 'react-native';

import { radius, size, space, type, useColors, useThemedStyles } from '@/theme';

export type BadgeTone = 'success' | 'warn' | 'neutral' | 'accent';

export function Badge({ label, tone = 'neutral' }: { label: string; tone?: BadgeTone }) {
  const c = useColors();
  const styles = useThemedStyles((palette) => ({
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.xs,
      paddingHorizontal: space.sm,
      paddingVertical: space.xxs,
      borderRadius: radius.pill,
      borderWidth: size.hairline,
      alignSelf: 'flex-start',
    },
    dot: {
      width: size.dot,
      height: size.dot,
      borderRadius: size.dot / 2,
      backgroundColor: palette.success,
    },
  }));

  const t = useMemo(
    () =>
      ({
        success: { bg: c.successBg, fg: c.successText, ring: c.successBg },
        warn: { bg: c.warnBg, fg: c.warnText, ring: c.warnBg },
        neutral: { bg: c.white, fg: c.navy, ring: c.line },
        accent: { bg: c.blueLight, fg: c.blue, ring: c.blueLight },
      }) satisfies Record<BadgeTone, { bg: string; fg: string; ring: string }>,
    [c],
  )[tone];

  return (
    <View style={[styles.badge, { backgroundColor: t.bg, borderColor: t.ring }]}>
      {tone === 'success' ? <View style={styles.dot} /> : null}
      <Text style={[type.micro, { color: t.fg }]}>{label}</Text>
    </View>
  );
}
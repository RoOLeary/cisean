import { Text, View } from 'react-native';

import type { Confidence } from '@/store/types';
import { radius, size, space, type, useColors } from '@/theme';

export function ConfidenceMeter({ level, onDark = false }: { level: Confidence; onDark?: boolean }) {
  const palette = useColors();
  const config: Record<Confidence, { label: string; filled: number; color: string }> = {
    high: { label: 'High confidence', filled: 3, color: palette.success },
    medium: { label: 'Medium confidence', filled: 2, color: palette.amber },
    low: { label: 'Low confidence', filled: 1, color: palette.orange },
  };
  const c = config[level];
  return (
    <View style={styles.row} accessibilityLabel={c.label}>
      <Text style={[type.micro, { color: onDark ? palette.whiteA85 : palette.slate }]}>{c.label}</Text>
      <View style={styles.bars}>
        {[0, 1, 2, 3].map((i) => (
          <View
            key={i}
            style={[
              styles.bar,
              {
                backgroundColor: i < c.filled ? c.color : onDark ? palette.whiteA20 : palette.meterIdle,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = {
  row: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
  bars: { flexDirection: 'row' as const, gap: space.xxs },
  bar: { width: size.meterBarWidth, height: size.meterBarHeight, borderRadius: radius.bar },
};
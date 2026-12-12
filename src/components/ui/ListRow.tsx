import { ChevronRight } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, icon, size, space, type } from '@/theme';
import { PressableScale } from './PressableScale';

type Props = {
  title: string;
  onPress: () => void;
  leading?: ReactNode;
  /** Draws a hairline above the row; pass `false` for the first row. */
  divider?: boolean;
};

export function ListRow({ title, onPress, leading, divider = true }: Props) {
  return (
    <View>
      {divider ? <View style={styles.divider} /> : null}
      <PressableScale
        onPress={onPress}
        pressedBg={colors.tint}
        scaleTo={0.98}
        style={styles.row}
        accessibilityLabel={title}
      >
        {leading}
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <ChevronRight size={icon.inline} color={colors.slate} strokeWidth={icon.strokeWidth} />
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  divider: { height: size.hairline, backgroundColor: colors.line },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingHorizontal: space.lg,
    paddingVertical: space.md + space.xxs,
    minHeight: size.touch,
  },
  title: { ...type.bodyMedium, color: colors.navy, flex: 1 },
});

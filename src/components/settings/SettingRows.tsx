import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { PressableScale, ToggleSwitch } from '@/components/ui';
import { icon, size, space, type, useColors, useThemedStyles } from '@/theme';

type Base = {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  /** Draws a hairline above the row; pass `false` for the first row. */
  divider?: boolean;
};

function useRowStyles() {
  return useThemedStyles((c) => ({
    divider: { height: size.hairline, backgroundColor: c.line },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.md,
      paddingHorizontal: space.lg,
      paddingVertical: space.md,
      minHeight: size.touch + space.md,
    },
    labels: { flex: 1 },
    title: { ...type.bodyMedium, color: c.navy },
    subtitle: { ...type.caption, color: c.slate, marginTop: space.xxs },
    value: { ...type.label, color: c.slate },
  }));
}

function Label({
  icon: Icon,
  title,
  subtitle,
  tone,
  styles,
}: Base & { tone?: string; styles: ReturnType<typeof useRowStyles> }) {
  const c = useColors();
  const ink = tone ?? c.navy;
  return (
    <>
      <Icon size={icon.md} color={ink} strokeWidth={icon.strokeWidth} />
      <View style={styles.labels}>
        <Text style={[styles.title, { color: ink }]}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
    </>
  );
}

export function ToggleRow({
  value,
  onValueChange,
  divider = true,
  ...label
}: Base & { value: boolean; onValueChange: (next: boolean) => void }) {
  const styles = useRowStyles();
  return (
    <View>
      {divider ? <View style={styles.divider} /> : null}
      <View style={styles.row}>
        <Label {...label} styles={styles} />
        <ToggleSwitch value={value} onValueChange={onValueChange} accessibilityLabel={label.title} />
      </View>
    </View>
  );
}

export function ActionRow({
  onPress,
  destructive,
  chevron,
  divider = true,
  ...label
}: Base & { onPress: () => void; destructive?: boolean; chevron?: boolean }) {
  const c = useColors();
  const styles = useRowStyles();
  return (
    <View>
      {divider ? <View style={styles.divider} /> : null}
      <PressableScale
        onPress={onPress}
        pressedBg={c.tint}
        scaleTo={0.98}
        style={styles.row}
        accessibilityLabel={label.title}
      >
        <Label {...label} tone={destructive ? c.orangeDark : c.navy} styles={styles} />
        {chevron ? <ChevronRight size={icon.inline} color={c.slate} strokeWidth={icon.strokeWidth} /> : null}
      </PressableScale>
    </View>
  );
}

export function InfoRow({ value, divider = true, ...label }: Base & { value: string }) {
  const styles = useRowStyles();
  return (
    <View>
      {divider ? <View style={styles.divider} /> : null}
      <View style={styles.row}>
        <Label {...label} styles={styles} />
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}
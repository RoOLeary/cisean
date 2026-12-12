import type { LucideIcon } from 'lucide-react-native';
import { StyleSheet, Text, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { icon, pillPalette, type PillVariant, radius, size, space, type, useColors } from '@/theme';

import { PressableScale } from './PressableScale';

export type { PillVariant };

type Props = {
  label: string;
  variant?: PillVariant;
  size?: 'md' | 'sm';
  icon?: LucideIcon;
  iconColor?: string;
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  accessibilityState?: PressableProps['accessibilityState'];
};

export function Pill({
  label,
  variant = 'primary',
  size: pillSize = 'md',
  icon: Icon,
  iconColor,
  onPress,
  disabled,
  style,
  accessibilityLabel,
  accessibilityState,
}: Props) {
  const c = useColors();
  const p = pillPalette(c)[variant];
  const sm = pillSize === 'sm';
  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled, ...accessibilityState }}
      pressedBg={p.pressed}
      hitSlop={sm ? (size.touch - size.pillHeightSm) / 2 : undefined}
      style={[
        styles.base,
        { backgroundColor: p.bg, borderColor: p.ring, minHeight: sm ? size.pillHeightSm : size.pillHeight },
        sm && styles.sm,
        style,
      ]}
    >
      {Icon ? (
        <Icon size={sm ? icon.sm : icon.inline} color={iconColor ?? p.fg} strokeWidth={icon.strokeWidthInline} />
      ) : null}
      <Text style={[sm ? type.pillSm : type.pill, { color: p.fg }]} numberOfLines={1}>
        {label}
      </Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    paddingHorizontal: space.lg,
    borderRadius: radius.pill,
    borderWidth: size.hairline,
  },
  sm: { paddingHorizontal: space.md, gap: space.xs },
});
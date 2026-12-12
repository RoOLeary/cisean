import type { LucideIcon } from 'lucide-react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import { icon, radius, size, useColors, useThemedStyles } from '@/theme';

import { PressableScale } from './PressableScale';

type Props = {
  icon: LucideIcon;
  onPress?: () => void;
  accessibilityLabel: string;
  strokeWidth?: number;
  iconColor?: string;
  style?: StyleProp<ViewStyle>;
};

export function IconButton({
  icon: Icon,
  onPress,
  accessibilityLabel,
  strokeWidth = icon.strokeWidth,
  iconColor,
  style,
}: Props) {
  const c = useColors();
  const tint = iconColor ?? c.navy;
  const styles = useThemedStyles((palette) => ({
    button: {
      width: size.iconButton,
      height: size.iconButton,
      borderRadius: radius.pill,
      backgroundColor: palette.white,
      borderWidth: size.hairline,
      borderColor: palette.line,
      alignItems: 'center',
      justifyContent: 'center',
    },
  }));

  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={accessibilityLabel}
      pressedBg={c.tint}
      style={[styles.button, style]}
    >
      <Icon size={icon.md} color={tint} strokeWidth={strokeWidth} />
    </PressableScale>
  );
}
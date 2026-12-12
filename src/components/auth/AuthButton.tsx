import { ActivityIndicator, Text } from 'react-native';

import { PressableScale } from '@/components/ui';
import { font, lightPalette, size, space, type, useColors, useThemedStyles } from '@/theme';

type Props = {
  label: string;
  onPress: () => void;
  loading?: boolean;
  variant?: 'primary' | 'ghost';
};

export function AuthButton({ label, onPress, loading, variant = 'primary' }: Props) {
  const c = useColors();
  const primary = variant === 'primary';
  const styles = useThemedStyles((palette) => ({
    btn: {
      minHeight: size.touch,
      borderRadius: 0,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: space.lg,
    },
    primary: { backgroundColor: palette.blue },
    ghost: { backgroundColor: palette.white, borderWidth: 2, borderColor: palette.navy },
    disabled: { opacity: 0.7 },
    primaryText: {
      color: lightPalette.white,
      fontFamily: font.semibold,
      letterSpacing: 1.2,
      textTransform: 'uppercase' as const,
    },
    ghostText: { color: palette.navy },
  }));

  return (
    <PressableScale
      onPress={onPress}
      disabled={loading}
      style={[styles.btn, primary ? styles.primary : styles.ghost, loading && styles.disabled]}
      pressedBg={primary ? c.blueDark : c.tint}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {loading ? (
        <ActivityIndicator color={primary ? lightPalette.white : c.navy} />
      ) : (
        <Text style={[type.textButton, primary ? styles.primaryText : styles.ghostText]}>{label}</Text>
      )}
    </PressableScale>
  );
}
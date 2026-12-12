import type { LucideIcon } from 'lucide-react-native';
import { Text, TextInput, View, type TextInputProps } from 'react-native';

import { icon, radius, size, space, type as typo, useColors, useThemedStyles } from '@/theme';

type Props = TextInputProps & {
  label: string;
  icon?: LucideIcon;
  error?: string;
};

export function AuthField({ label, icon: Icon, error, style, ...rest }: Props) {
  const c = useColors();
  const styles = useThemedStyles((palette) => ({
    wrap: { gap: space.xs },
    label: { ...typo.captionMedium, color: palette.navy },
    field: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.sm,
      minHeight: size.fieldMinHeight,
      paddingHorizontal: space.md,
      borderRadius: radius.field,
      borderWidth: size.hairline,
      borderColor: palette.line,
      backgroundColor: palette.white,
    },
    fieldError: { borderColor: palette.orange },
    input: { flex: 1, ...typo.body, color: palette.navy, paddingVertical: space.sm },
    error: { ...typo.caption, color: palette.orangeDark },
  }));

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.field, error ? styles.fieldError : null]}>
        {Icon ? <Icon size={icon.inline} color={c.slate} strokeWidth={icon.strokeWidth} /> : null}
        <TextInput
          placeholderTextColor={c.slate}
          style={[styles.input, style]}
          autoCapitalize="none"
          autoCorrect={false}
          {...rest}
        />
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}
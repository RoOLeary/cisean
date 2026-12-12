import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { colors, radius, size, space, type as typo } from '@/theme';

type Props = TextInputProps & {
  label: string;
  hint?: string;
  error?: string;
};

export function FormTextArea({ label, hint, error, style, ...rest }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
      <TextInput
        placeholderTextColor={colors.slate}
        multiline
        textAlignVertical="top"
        style={[styles.input, error ? styles.inputError : null, style]}
        {...rest}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space.xs },
  label: { ...typo.captionMedium, color: colors.navy },
  hint: { ...typo.caption, color: colors.slate },
  input: {
    minHeight: 120,
    maxHeight: 200,
    paddingHorizontal: space.md,
    paddingVertical: space.md,
    borderRadius: radius.field,
    borderWidth: size.hairline,
    borderColor: colors.line,
    backgroundColor: colors.white,
    ...typo.body,
    color: colors.navy,
  },
  inputError: { borderColor: colors.orange },
  error: { ...typo.caption, color: colors.orangeDark },
});
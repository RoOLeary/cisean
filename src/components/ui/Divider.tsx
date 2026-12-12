import { StyleSheet, Text, View } from 'react-native';

import { colors, size, space, type } from '@/theme';

/** A hairline rule, or two rules with centred text when `label` is set. */
export function Divider({ label }: { label?: string }) {
  if (!label) return <View style={styles.rule} />;
  return (
    <View style={styles.row}>
      <View style={[styles.rule, styles.flex]} />
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.rule, styles.flex]} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  rule: { height: size.hairline, backgroundColor: colors.line },
  flex: { flex: 1 },
  label: { ...type.label, color: colors.slate },
});

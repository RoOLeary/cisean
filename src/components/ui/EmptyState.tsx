import type { LucideIcon } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { colors, icon, radius, size, space, type } from '@/theme';
import { Card } from './Card';

type Props = { icon: LucideIcon; title: string; subtitle: string };

export function EmptyState({ icon: Icon, title, subtitle }: Props) {
  return (
    <Card style={styles.card}>
      <View style={styles.circle}>
        <Icon size={icon.lg} color={colors.blue} strokeWidth={icon.strokeWidth} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { alignItems: 'center', paddingVertical: space.xl * 1.5, paddingHorizontal: space.xl, gap: space.sm },
  circle: {
    width: size.emptyIcon,
    height: size.emptyIcon,
    borderRadius: radius.pill,
    backgroundColor: colors.blueLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.sm,
  },
  title: { ...type.headerTitle, color: colors.navy, textAlign: 'center' },
  subtitle: { ...type.body, color: colors.slate, textAlign: 'center' },
});

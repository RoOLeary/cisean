import { Pressable, ScrollView, Text, View } from 'react-native';

import type { Category } from '@/store/types';
import { radius, size, space, type, useThemedStyles } from '@/theme';

import { STORE_H_PAD } from './spacing';

type Props = {
  categories: Category[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

export function CategoryRail({ categories, selectedId, onSelect }: Props) {
  const active = selectedId ?? 'all';
  const styles = useThemedStyles((c) => ({
    outer: {
      paddingTop: space.xs,
      paddingBottom: space.xs,
    },
    track: {
      flexDirection: 'row' as const,
      gap: space.sm,
      paddingHorizontal: STORE_H_PAD,
      alignItems: 'center' as const,
    },
    chip: {
      flexShrink: 0,
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      gap: space.xs,
      paddingHorizontal: space.md,
      paddingVertical: space.sm,
      borderRadius: radius.pill,
      borderWidth: size.hairline,
      borderColor: c.line,
      backgroundColor: c.white,
    },
    chipSelected: {
      backgroundColor: c.navy,
      borderColor: c.navy,
    },
    chipPressed: { opacity: 0.9 },
    emoji: { fontSize: 12, lineHeight: 14 },
    label: { ...type.pillSm, lineHeight: 17, color: c.slate },
    labelSelected: { ...type.pillSm, lineHeight: 17, color: c.inverse },
    trail: { width: space.xs },
  }));

  const select = (id: string) => {
    const next = id === 'all' ? null : id;
    if (next === selectedId) return;
    onSelect(next);
  };

  return (
    <View style={styles.outer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.track}>
        {categories.map((cat) => {
          const selected = active === cat.id;
          return (
            <Pressable
              key={cat.id}
              onPress={() => select(cat.id)}
              accessibilityRole="tab"
              accessibilityLabel={cat.label}
              accessibilityState={{ selected }}
              style={({ pressed }) => [styles.chip, selected && styles.chipSelected, pressed && styles.chipPressed]}
            >
              <Text style={styles.emoji}>{cat.emoji}</Text>
              <Text style={selected ? styles.labelSelected : styles.label} numberOfLines={1}>
                {cat.label}
              </Text>
            </Pressable>
          );
        })}
        <View style={styles.trail} />
      </ScrollView>
    </View>
  );
}
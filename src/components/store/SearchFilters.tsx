import { ScrollView, View } from 'react-native';

import { Pill, SectionLabel } from '@/components/ui';
import type { SearchQuickFilter, SearchSort } from '@/data/searchCatalog';
import type { Category } from '@/store/types';
import { space, useThemedStyles } from '@/theme';

import { CategoryRail } from './CategoryRail';
import { STORE_H_PAD } from './spacing';

type Props = {
  categories: Category[];
  categoryId: string | null;
  onCategoryId: (id: string | null) => void;
  sort: SearchSort;
  onSort: (sort: SearchSort) => void;
  quickFilters: SearchQuickFilter[];
  onToggleQuickFilter: (filter: SearchQuickFilter) => void;
  showRelevanceSort: boolean;
};

const SORT_OPTIONS: { id: SearchSort; label: string }[] = [
  { id: 'relevance', label: 'Relevance' },
  { id: 'rating', label: 'Top rated' },
  { id: 'priceAsc', label: 'Price ↑' },
  { id: 'priceDesc', label: 'Price ↓' },
];

const QUICK_OPTIONS: { id: SearchQuickFilter; label: string }[] = [
  { id: 'new', label: 'New in' },
  { id: 'gifts', label: 'Gifts' },
  { id: 'sale', label: 'On sale' },
];

export function SearchFilters({
  categories,
  categoryId,
  onCategoryId,
  sort,
  onSort,
  quickFilters,
  onToggleQuickFilter,
  showRelevanceSort,
}: Props) {
  const styles = useThemedStyles(() => ({
    block: { gap: space.sm, paddingBottom: space.sm },
    row: {
      flexDirection: 'row' as const,
      gap: space.sm,
      paddingHorizontal: STORE_H_PAD,
      alignItems: 'center' as const,
    },
    trail: { width: space.xs },
    labelPad: { paddingHorizontal: STORE_H_PAD },
  }));

  const sortChoices = showRelevanceSort ? SORT_OPTIONS : SORT_OPTIONS.filter((o) => o.id !== 'relevance');

  return (
    <View style={styles.block}>
      <CategoryRail categories={categories} selectedId={categoryId} onSelect={onCategoryId} />

      <View style={styles.labelPad}>
        <SectionLabel>Sort</SectionLabel>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {sortChoices.map((opt) => (
          <Pill
            key={opt.id}
            label={opt.label}
            size="sm"
            variant={sort === opt.id ? 'primary' : 'outline'}
            onPress={() => onSort(opt.id)}
            accessibilityState={{ selected: sort === opt.id }}
          />
        ))}
        <View style={styles.trail} />
      </ScrollView>

      <View style={styles.labelPad}>
        <SectionLabel>Refine</SectionLabel>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {QUICK_OPTIONS.map((opt) => {
          const on = quickFilters.includes(opt.id);
          return (
            <Pill
              key={opt.id}
              label={opt.label}
              size="sm"
              variant={on ? 'primary' : 'outline'}
              onPress={() => onToggleQuickFilter(opt.id)}
              accessibilityState={{ selected: on }}
            />
          );
        })}
        <View style={styles.trail} />
      </ScrollView>
    </View>
  );
}
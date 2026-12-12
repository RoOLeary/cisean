import { Search, SearchX } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import { ScrollView, TextInput, View } from 'react-native';

import { ProductCard } from '@/components/store/ProductCard';
import { SearchFilters } from '@/components/store/SearchFilters';
import { PRODUCT_TILE_CART_BLEED, STORE_H_PAD, STORE_ITEM_GAP } from '@/components/store/spacing';
import { EmptyState, ScreenHeader, SectionLabel, ThemedScreen } from '@/components/ui';
import {
  defaultSearchSort,
  hasActiveSearchFilters,
  searchProducts,
  type SearchQuickFilter,
  type SearchSort,
} from '@/data/searchCatalog';
import { useStore } from '@/store';
import type { Product } from '@/store/types';
import { icon, radius, size, space, type, useColors, useThemedStyles } from '@/theme';

export default function SearchScreen() {
  const c = useColors();
  const [query, setQuery] = useState('');
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [sort, setSort] = useState<SearchSort>('rating');
  const [quickFilters, setQuickFilters] = useState<SearchQuickFilter[]>([]);

  const allProducts = useStore((s) => s.products);
  const categories = useStore((s) => s.categories);

  const categoryLabelById = useMemo(
    () => new Map(categories.map((cat) => [cat.id, cat.label])),
    [categories],
  );

  const trimmed = query.trim();
  const showRelevanceSort = trimmed.length > 0;
  const effectiveSort = showRelevanceSort ? sort : sort === 'relevance' ? 'rating' : sort;

  const results = useMemo(
    () =>
      searchProducts(allProducts, {
        query,
        categoryId,
        sort: effectiveSort,
        quickFilters,
        categoryLabelById,
      }),
    [allProducts, categoryId, categoryLabelById, effectiveSort, quickFilters, query],
  );

  const gridRows = useMemo(() => {
    const rows: Product[][] = [];
    for (let i = 0; i < results.length; i += 2) {
      rows.push(results.slice(i, i + 2));
    }
    return rows;
  }, [results]);

  const onToggleQuickFilter = useCallback((filter: SearchQuickFilter) => {
    setQuickFilters((prev) => (prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]));
  }, []);

  const onSort = useCallback((next: SearchSort) => {
    setSort(next);
  }, []);

  const onQueryChange = useCallback((text: string) => {
    setQuery(text);
    setSort((prev) => {
      const hasQuery = text.trim().length > 0;
      if (hasQuery && prev === 'rating') return defaultSearchSort(text);
      if (!hasQuery && prev === 'relevance') return 'rating';
      return prev;
    });
  }, []);

  const filtersActive = hasActiveSearchFilters({ query, categoryId, quickFilters });

  const resultsTitle = useMemo(() => {
    if (trimmed) {
      return `${results.length} result${results.length === 1 ? '' : 's'}`;
    }
    if (categoryId && categoryId !== 'all') {
      const label = categoryLabelById.get(categoryId);
      return label ?? 'Collection';
    }
    if (quickFilters.length) return 'Matching picks';
    return 'All products';
  }, [categoryId, categoryLabelById, quickFilters.length, results.length, trimmed]);

  const styles = useThemedStyles((palette) => ({
    body: { flex: 1 },
    searchWrap: {
      paddingHorizontal: STORE_H_PAD,
      paddingBottom: space.sm,
    },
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
    input: { flex: 1, ...type.body, color: palette.navy, paddingVertical: space.sm },
    scroll: { flex: 1 },
    content: { paddingBottom: space.xxl, gap: space.md },
    gridSection: {
      gap: space.md,
      paddingHorizontal: STORE_H_PAD,
      paddingTop: PRODUCT_TILE_CART_BLEED,
    },
    row: { flexDirection: 'row' as const, gap: STORE_ITEM_GAP },
    cell: { flex: 1 },
    cellSpacer: { flex: 1 },
    emptyWrap: { paddingHorizontal: STORE_H_PAD },
  }));

  const showEmpty = filtersActive && results.length === 0;
  const showResults = results.length > 0;

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Catalog" title="Search" onBack={false} />
      <View style={styles.searchWrap}>
        <View style={styles.field}>
          <Search size={icon.inline} color={c.slate} strokeWidth={icon.strokeWidth} />
          <TextInput
            value={query}
            onChangeText={onQueryChange}
            placeholder="Products, categories, gifts…"
            placeholderTextColor={c.slate}
            style={styles.input}
            autoCapitalize="none"
            autoCorrect={false}
            clearButtonMode="while-editing"
            returnKeyType="search"
            accessibilityLabel="Search products"
          />
        </View>
      </View>
      <SearchFilters
        categories={categories}
        categoryId={categoryId}
        onCategoryId={setCategoryId}
        sort={effectiveSort}
        onSort={onSort}
        quickFilters={quickFilters}
        onToggleQuickFilter={onToggleQuickFilter}
        showRelevanceSort={showRelevanceSort}
      />
      <ScrollView style={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {showEmpty ? (
            <View style={styles.emptyWrap}>
              <EmptyState
                icon={SearchX}
                title="No matches"
                subtitle={
                  trimmed
                    ? `Nothing matches “${trimmed}” with the current filters. Try clearing refine pills or another category.`
                    : 'No products match these filters. Try another category or turn off refine pills.'
                }
              />
            </View>
          ) : null}
          {showResults ? (
            <>
              <View style={{ paddingHorizontal: STORE_H_PAD }}>
                <SectionLabel>{resultsTitle}</SectionLabel>
              </View>
              <View style={styles.gridSection}>
                {gridRows.map((row, rowIndex) => (
                  <View key={`row-${rowIndex}`} style={styles.row}>
                    {row.map((product, columnIndex) => (
                      <View key={product.id} style={styles.cell}>
                        <ProductCard product={product} index={rowIndex * 2 + columnIndex} />
                      </View>
                    ))}
                    {row.length === 1 ? <View style={styles.cellSpacer} /> : null}
                  </View>
                ))}
              </View>
            </>
          ) : null}
        </View>
      </ScrollView>
    </ThemedScreen>
  );
}
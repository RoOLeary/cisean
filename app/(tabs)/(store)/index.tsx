import { router } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, type ElementRef } from 'react';
import { ScrollView, Text, View } from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';

import { CategoryRail } from '@/components/store/CategoryRail';
import { ProductCard } from '@/components/store/ProductCard';
import { ProductCarousel } from '@/components/store/ProductCarousel';
import { PromoCarousel } from '@/components/store/PromoCarousel';
import { StoreHeader } from '@/components/store/StoreHeader';
import { StoreWelcome } from '@/components/store/StoreWelcome';
import {
  PRODUCT_TILE_CART_BLEED,
  STORE_BLOCK_GAP,
  STORE_H_PAD,
  STORE_ITEM_GAP,
} from '@/components/store/spacing';
import { SectionLabel, ThemedScreen } from '@/components/ui';
import { buildStoreCarousels, productsInCategory, storeGridSectionTitle } from '@/data/storeCatalog';
import { useStore } from '@/store';
import type { PromoSlide, Product } from '@/store/types';
import { space, type, useThemedStyles } from '@/theme';

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

export default function StoreHomeScreen() {
  const listRef = useRef<ElementRef<typeof ScrollView>>(null);
  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.y;
    },
  });

  const categories = useStore((s) => s.categories);
  const selectedCategoryId = useStore((s) => s.selectedCategoryId);
  const setCategory = useStore((s) => s.setCategory);
  const allProducts = useStore((s) => s.products);
  const promos = useStore((s) => s.promos);
  const products = useMemo(
    () => productsInCategory(allProducts, selectedCategoryId),
    [allProducts, selectedCategoryId],
  );

  const prevCategoryId = useRef(selectedCategoryId);
  useEffect(() => {
    if (prevCategoryId.current === selectedCategoryId) return;
    prevCategoryId.current = selectedCategoryId;
    listRef.current?.scrollTo({ y: 0, animated: true });
  }, [selectedCategoryId]);

  const carousels = useMemo(
    () => buildStoreCarousels(allProducts, categories, selectedCategoryId),
    [allProducts, categories, selectedCategoryId],
  );
  const gridTitle = useMemo(
    () => storeGridSectionTitle(categories, selectedCategoryId),
    [categories, selectedCategoryId],
  );

  const gridRows = useMemo(() => {
    const rows: Product[][] = [];
    for (let i = 0; i < products.length; i += 2) {
      rows.push(products.slice(i, i + 2));
    }
    return rows;
  }, [products]);

  const onPromoCta = useCallback(
    (slide: PromoSlide) => {
      if (slide.id === 'p1') setCategory('new');
      else if (slide.id === 'p2') router.push('/(tabs)/profile');
      else if (slide.id === 'p3') setCategory('essentials');
    },
    [setCategory],
  );

  const styles = useThemedStyles((c) => ({
    content: { paddingBottom: space.xxl },
    header: { gap: STORE_BLOCK_GAP, paddingBottom: space.sm },
    gridLabel: { paddingHorizontal: STORE_H_PAD },
    gridSection: {
      gap: space.md,
      paddingHorizontal: STORE_H_PAD,
      paddingTop: PRODUCT_TILE_CART_BLEED,
      paddingBottom: space.xxs,
    },
    row: { flexDirection: 'row' as const, gap: STORE_ITEM_GAP },
    cell: { flex: 1 },
    cellSpacer: { flex: 1 },
    empty: { ...type.body, color: c.slate, textAlign: 'center' as const, padding: space.lg },
  }));

  return (
    <ThemedScreen>
      <StoreHeader sticky scrollY={scrollY} />
      <AnimatedScrollView
        ref={listRef}
        style={{ flex: 1 }}
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <StoreWelcome />
          <PromoCarousel slides={promos} onCta={onPromoCta} />
          <CategoryRail categories={categories} selectedId={selectedCategoryId} onSelect={setCategory} />
          {carousels.map((section) => (
            <ProductCarousel key={section.id} title={section.title} products={section.products} />
          ))}
          <View style={styles.gridLabel}>
            <SectionLabel>{gridTitle}</SectionLabel>
          </View>
        </View>
        <View style={styles.gridSection}>
          {gridRows.length === 0 ? (
            <Text style={styles.empty}>No products in this category.</Text>
          ) : (
            gridRows.map((row, rowIndex) => (
              <View key={`row-${rowIndex}`} style={styles.row}>
                {row.map((product, columnIndex) => (
                  <View key={product.id} style={styles.cell}>
                    <ProductCard product={product} index={rowIndex * 2 + columnIndex} />
                  </View>
                ))}
                {row.length === 1 ? <View style={styles.cellSpacer} /> : null}
              </View>
            ))
          )}
        </View>
      </AnimatedScrollView>
    </ThemedScreen>
  );
}
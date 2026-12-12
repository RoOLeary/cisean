import type { Category, Product } from '@/store/types';

import { productCarouselSections } from './catalog';

export function productsInCategory(products: Product[], categoryId: string | null): Product[] {
  if (!categoryId || categoryId === 'all') return products;
  return products.filter((p) => p.categoryId === categoryId);
}

export type StoreCarouselSection = {
  id: string;
  title: string;
  products: Product[];
};

/** Curated rails when browsing all; one category rail when a pill is selected. */
export function buildStoreCarousels(
  catalog: Product[],
  categories: Category[],
  selectedCategoryId: string | null,
): StoreCarouselSection[] {
  if (!selectedCategoryId || selectedCategoryId === 'all') {
    return productCarouselSections
      .map((section) => ({
        id: section.id,
        title: section.title,
        products: section.productIds
          .map((id) => catalog.find((p) => p.id === id))
          .filter((p): p is Product => !!p),
      }))
      .filter((section) => section.products.length > 0);
  }

  const products = productsInCategory(catalog, selectedCategoryId);
  if (!products.length) return [];

  const title = categories.find((c) => c.id === selectedCategoryId)?.label ?? 'Collection';
  return [{ id: selectedCategoryId, title, products }];
}

export function relatedProducts(catalog: Product[], current: Product, limit = 4): Product[] {
  return catalog
    .filter((p) => p.id !== current.id)
    .sort((a, b) => {
      const aCat = a.categoryId === current.categoryId ? 0 : 1;
      const bCat = b.categoryId === current.categoryId ? 0 : 1;
      if (aCat !== bCat) return aCat - bCat;
      return b.rating - a.rating;
    })
    .slice(0, limit);
}

export function storeGridSectionTitle(categories: Category[], selectedCategoryId: string | null): string {
  if (!selectedCategoryId || selectedCategoryId === 'all') return 'Popular now';
  return categories.find((c) => c.id === selectedCategoryId)?.label ?? 'Results';
}
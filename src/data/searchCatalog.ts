import type { Product } from '@/store/types';

export type SearchSort = 'relevance' | 'rating' | 'priceAsc' | 'priceDesc';

export type SearchQuickFilter = 'sale' | 'gifts' | 'new';

const QUICK_FILTER_MATCH: Record<SearchQuickFilter, (p: Product) => boolean> = {
  sale: (p) => p.categoryId === 'sale' || p.badge?.includes('%') === true,
  gifts: (p) => p.categoryId === 'gifts' || p.badge === 'Gift pick',
  new: (p) => p.categoryId === 'new' || p.badge === 'New',
};

function matchesQuery(product: Product, query: string, categoryLabelById: Map<string, string>) {
  const category = categoryLabelById.get(product.categoryId)?.toLowerCase() ?? '';
  return (
    product.name.toLowerCase().includes(query) ||
    product.subtitle.toLowerCase().includes(query) ||
    product.badge?.toLowerCase().includes(query) ||
    category.includes(query)
  );
}

function relevanceRank(product: Product, query: string, categoryLabelById: Map<string, string>) {
  const q = query;
  const name = product.name.toLowerCase();
  const subtitle = product.subtitle.toLowerCase();
  const category = categoryLabelById.get(product.categoryId)?.toLowerCase() ?? '';
  if (name.startsWith(q)) return 0;
  if (name.includes(q)) return 1;
  if (subtitle.includes(q)) return 2;
  if (product.badge?.toLowerCase().includes(q)) return 3;
  if (category.includes(q)) return 4;
  return 5;
}

export function searchProducts(
  catalog: Product[],
  opts: {
    query: string;
    categoryId: string | null;
    sort: SearchSort;
    quickFilters: SearchQuickFilter[];
    categoryLabelById: Map<string, string>;
  },
): Product[] {
  const trimmed = opts.query.trim().toLowerCase();
  let list = catalog;

  if (trimmed) {
    list = list.filter((p) => matchesQuery(p, trimmed, opts.categoryLabelById));
  }

  if (opts.categoryId && opts.categoryId !== 'all') {
    list = list.filter((p) => p.categoryId === opts.categoryId);
  }

  if (opts.quickFilters.length) {
    const flags = opts.quickFilters;
    list = list.filter((p) => flags.some((f) => QUICK_FILTER_MATCH[f](p)));
  }

  const sort = trimmed ? opts.sort : opts.sort === 'relevance' ? 'rating' : opts.sort;

  const sorted = [...list];
  switch (sort) {
    case 'relevance':
      sorted.sort(
        (a, b) =>
          relevanceRank(a, trimmed, opts.categoryLabelById) - relevanceRank(b, trimmed, opts.categoryLabelById),
      );
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'priceAsc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'priceDesc':
      sorted.sort((a, b) => b.price - a.price);
      break;
  }

  return sorted;
}

export function defaultSearchSort(query: string): SearchSort {
  return query.trim() ? 'relevance' : 'rating';
}

export function hasActiveSearchFilters(opts: {
  query: string;
  categoryId: string | null;
  quickFilters: SearchQuickFilter[];
}): boolean {
  return (
    !!opts.query.trim() ||
    (!!opts.categoryId && opts.categoryId !== 'all') ||
    opts.quickFilters.length > 0
  );
}
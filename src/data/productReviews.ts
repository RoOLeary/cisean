import type { Product } from '@/store/types';

export type ProductReview = {
  id: string;
  author: string;
  rating: number;
  body: string;
  when: string;
};

const snippets: ProductReview[] = [
  {
    id: 'r1',
    author: 'Jamie L.',
    rating: 5,
    body: 'Exactly what I wanted — packaging was thoughtful and it arrived a day early.',
    when: '1 week ago',
  },
  {
    id: 'r2',
    author: 'Sam K.',
    rating: 4,
    body: 'Great quality for the price. Would buy again in another colour.',
    when: '3 weeks ago',
  },
  {
    id: 'r3',
    author: 'Riley P.',
    rating: 5,
    body: 'Feels premium in person. Sizing notes in the listing were spot on.',
    when: '1 month ago',
  },
];

/** Deterministic demo reviews per product (replace with your reviews API). */
export function reviewsForProduct(product: Product): ProductReview[] {
  const seed = product.id.split('').reduce((n, c) => n + c.charCodeAt(0), 0);
  const start = seed % snippets.length;
  return [0, 1, 2].map((i) => snippets[(start + i) % snippets.length]!);
}
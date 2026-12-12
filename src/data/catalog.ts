import type { Category, Product, PromoSlide } from '@/store/types';

export const categories: Category[] = [
  { id: 'all', label: 'All', emoji: '✦' },
  { id: 'new', label: 'New in', emoji: '◇' },
  { id: 'essentials', label: 'Essentials', emoji: '◻' },
  { id: 'gifts', label: 'Gifts', emoji: '◈' },
  { id: 'sale', label: 'Sale', emoji: '◆' },
];

export const promos: PromoSlide[] = [
  {
    id: 'p1',
    title: 'Season edit',
    subtitle: 'Curated pieces with free delivery this week.',
    cta: 'Shop the edit',
    tone: 'ink',
  },
  {
    id: 'p2',
    title: 'Members perk',
    subtitle: 'Early access to drops — sign in to unlock.',
    cta: 'View perks',
    tone: 'accent',
  },
  {
    id: 'p3',
    title: 'Bundles',
    subtitle: 'Save 15% when you pair any two essentials.',
    cta: 'Build a bundle',
    tone: 'ink',
  },
];

export type ProductCarouselSection = {
  id: string;
  title: string;
  productIds: string[];
};

/** Horizontal product rails on the store home screen. */
export const productCarouselSections: ProductCarouselSection[] = [
  { id: 'new', title: 'New arrivals', productIds: ['sku-101', 'sku-108', 'sku-105', 'sku-107'] },
  { id: 'gifts', title: 'Gift ideas', productIds: ['sku-103', 'sku-107', 'sku-102', 'sku-106'] },
  { id: 'essentials', title: 'Everyday essentials', productIds: ['sku-104', 'sku-106', 'sku-102', 'sku-105'] },
];

export const products: Product[] = [
  {
    id: 'sku-101',
    name: 'Linen weekender',
    subtitle: 'Sand · One size',
    price: 128,
    categoryId: 'new',
    badge: 'New',
    rating: 4.8,
  },
  {
    id: 'sku-102',
    name: 'Studio mug set',
    subtitle: 'Matte white · Set of 2',
    price: 42,
    categoryId: 'essentials',
    rating: 4.6,
  },
  {
    id: 'sku-103',
    name: 'Merino throw',
    subtitle: 'Charcoal · 130×170 cm',
    price: 89,
    categoryId: 'gifts',
    badge: 'Gift pick',
    rating: 4.9,
  },
  {
    id: 'sku-104',
    name: 'Desk lamp',
    subtitle: 'Brushed steel',
    price: 74,
    categoryId: 'essentials',
    rating: 4.5,
  },
  {
    id: 'sku-105',
    name: 'Trail bottle',
    subtitle: '750 ml · Slate',
    price: 28,
    categoryId: 'sale',
    badge: '-20%',
    rating: 4.7,
  },
  {
    id: 'sku-106',
    name: 'Cable organizer',
    subtitle: 'Recycled felt',
    price: 19,
    categoryId: 'essentials',
    rating: 4.4,
  },
  {
    id: 'sku-107',
    name: 'Scented candle',
    subtitle: 'Cedar & fig · 45 h',
    price: 36,
    categoryId: 'gifts',
    rating: 4.8,
  },
  {
    id: 'sku-108',
    name: 'Crossbody bag',
    subtitle: 'Olive · Adjustable strap',
    price: 96,
    categoryId: 'new',
    rating: 4.6,
  },
];

export const profileDemo = {
  stats: [
    { label: 'Orders', value: '12' },
    { label: 'Saved', value: '8' },
    { label: 'Points', value: '340' },
  ],
  recognitions: [
    { label: 'Early member', tone: 'neutral' as const },
    { label: 'Newsletter', tone: 'accent' as const },
  ],
};
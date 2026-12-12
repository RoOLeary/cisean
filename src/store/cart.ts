import type { StoreState } from './types';

const EMPTY_CART_LINES: Record<string, number> = {};

export const getCartLines = (s: Pick<StoreState, 'cartLines'>): Record<string, number> =>
  s.cartLines ?? EMPTY_CART_LINES;

export const cartLineTotal = (lines: Record<string, number>) =>
  Object.values(lines).reduce((sum, n) => sum + (Number.isFinite(n) ? n : 0), 0);
import { categories, products, promos } from '@/data/catalog';
import { cartLineTotal, getCartLines } from '../cart';
import type { CatalogSlice, SliceCreator } from '../types';

export const createCatalogSlice: SliceCreator<CatalogSlice> = (set) => ({
  categories,
  products,
  promos,
  selectedCategoryId: null,
  cartCount: 0,
  cartLines: {},
  setCategory: (id) => set({ selectedCategoryId: id }, undefined, 'catalog/setCategory'),
  setCartLineQty: (productId, qty) =>
    set(
      (s) => {
        const cartLines = { ...getCartLines(s) };
        if (qty <= 0) delete cartLines[productId];
        else cartLines[productId] = qty;
        return { cartLines, cartCount: cartLineTotal(cartLines) };
      },
      undefined,
      'catalog/setCartLineQty',
    ),
  toggleCartItem: (productId) =>
    set(
      (s) => {
        const lines = { ...getCartLines(s) };
        if ((lines[productId] ?? 0) > 0) delete lines[productId];
        else lines[productId] = 1;
        return { cartLines: lines, cartCount: cartLineTotal(lines) };
      },
      undefined,
      'catalog/toggleCartItem',
    ),
  addToCart: (productId) =>
    set(
      (s) => {
        const lines = getCartLines(s);
        const qty = (lines[productId] ?? 0) + 1;
        const cartLines = { ...lines, [productId]: qty };
        return { cartLines, cartCount: cartLineTotal(cartLines) };
      },
      undefined,
      'catalog/addToCart',
    ),
  clearCart: () => set({ cartLines: {}, cartCount: 0 }, undefined, 'catalog/clearCart'),
});
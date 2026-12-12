import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMemo } from 'react';
import { create } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';
import { useShallow } from 'zustand/react/shallow';

import { createAuthSlice } from './slices/auth';
import { createCatalogSlice } from './slices/catalog';
import { createChatSlice } from './slices/chat';
import { createFeedbackSlice } from './slices/feedback';
import { createPrefsSlice } from './slices/prefs';
import { cartLineTotal, getCartLines } from './cart';
import type { Product, StoreState, Thread, ThreadId } from './types';

type Persisted = {
  session?: StoreState['session'];
  cartCount?: number;
  cartLines?: Record<string, number>;
  notifyAnswers?: boolean;
  notifyPromos?: boolean;
  darkMode?: boolean;
  reduceMotion?: boolean;
  usefulVotes?: Record<string, boolean>;
};

export const useStore = create<StoreState>()(
  devtools(
    persist(
      (...a) => ({
        ...createCatalogSlice(...a),
        ...createChatSlice(...a),
        ...createAuthSlice(...a),
        ...createPrefsSlice(...a),
        ...createFeedbackSlice(...a),
      }),
      {
        name: 'cisean',
        storage: createJSONStorage(() => AsyncStorage),
        version: 5,
        migrate: (persisted, version) => {
          const p = (persisted ?? {}) as Persisted;
          const cartLines = p.cartLines ?? {};
          const fromLines = cartLineTotal(cartLines);
          const cartCount = fromLines > 0 ? fromLines : (p.cartCount ?? 0);
          const base = { ...p, cartLines, cartCount };
          let next = base;
          if (version < 2) {
            next = { ...base, darkMode: p.darkMode ?? false, reduceMotion: p.reduceMotion ?? false };
          }
          if (version < 4) {
            delete (next as Record<string, unknown>).scheduleDayId;
            delete (next as Record<string, unknown>).favoriteSessionIds;
            delete (next as Record<string, unknown>).pressCredentials;
          }
          const session = next.session;
          if (session?.memberSince === '2025') {
            next = { ...next, session: { ...session, memberSince: '2026' } };
          }
          if (version < 5) {
            const s = next.session;
            if (s && (s.name === 'demo' || s.name === 'Demo')) {
              next = { ...next, session: { ...s, name: 'Rónán' } };
            }
          }
          return next;
        },
        partialize: (s) => ({
          session: s.session,
          cartCount: s.cartCount,
          cartLines: getCartLines(s),
          notifyAnswers: s.notifyAnswers,
          notifyPromos: s.notifyPromos,
          darkMode: s.darkMode,
          reduceMotion: s.reduceMotion,
          usefulVotes: s.usefulVotes,
        }),
        onRehydrateStorage: () => (state) => {
          const session = state?.session;
          if (!session) return;
          if (session.name === 'demo' || session.name === 'Demo') {
            useStore.setState({ session: { ...session, name: 'Rónán' } });
          }
        },
      },
    ),
    { name: 'Cisean' },
  ),
);

export { useShallow };
export { cartLineTotal, getCartLines } from './cart';
export type * from './types';

export const selectProduct =
  (id: string | undefined) =>
  (s: StoreState): Product | undefined =>
    s.products.find((p) => p.id === id);

/** Derive in component `useMemo` — do not pass to `useStore`; `.filter()` is a new array every read. */
export const selectFilteredProducts = (s: StoreState): Product[] => {
  const cat = s.selectedCategoryId;
  if (!cat || cat === 'all') return s.products;
  return s.products.filter((p) => p.categoryId === cat);
};

export const selectThread =
  (id: ThreadId) =>
  (s: StoreState): Thread =>
    s.threads[id];

export const selectHasUserMessage = (id: ThreadId) => (s: StoreState) =>
  s.threads[id].messages.some((m) => m.role === 'user');

export const selectCartQty = (productId: string) => (s: StoreState) => getCartLines(s)[productId] ?? 0;

export type CartEntry = { product: Product; qty: number };

export const selectCartEntries = (s: StoreState): CartEntry[] =>
  Object.entries(getCartLines(s)).flatMap(([id, qty]) => {
    if (qty <= 0) return [];
    const product = s.products.find((p) => p.id === id);
    return product ? [{ product, qty }] : [];
  });

export const selectCartSubtotal = (s: StoreState) =>
  selectCartEntries(s).reduce((sum, { product, qty }) => sum + product.price * qty, 0);

/** Bag lines for UI — avoids selectors that allocate a new array on every snapshot read. */
export function useCartEntries(): CartEntry[] {
  const cartLines = useStore((s) => s.cartLines);
  const products = useStore((s) => s.products);
  return useMemo(
    () =>
      Object.entries(getCartLines({ cartLines })).flatMap(([id, qty]) => {
        if (qty <= 0) return [];
        const product = products.find((p) => p.id === id);
        return product ? [{ product, qty }] : [];
      }),
    [cartLines, products],
  );
}

export const useProduct = (id: string | undefined) => useStore(selectProduct(id));
export const useThread = (id: ThreadId) => useStore(selectThread(id));

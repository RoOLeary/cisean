import { router } from 'expo-router';
import { startTransition } from 'react';

/** View transitions only run inside React Transitions — wrap navigation. */
export function navigateToProduct(productId: string) {
  startTransition(() => {
    router.push({ pathname: '/(tabs)/(store)/product/[id]', params: { id: productId } });
  });
}
import type { ViewTransitionInstance } from 'react';
import { SharedTransition } from 'react-native-reanimated';

export const productHeroTag = (productId: string) => `product-hero-${productId}`;

export const PRODUCT_HERO_REANIMATED = SharedTransition.springify().damping(22).stiffness(200);

type AnimatablePseudo = {
  animate?: (
    keyframes: Keyframe[] | PropertyIndexedKeyframes,
    options?: KeyframeAnimationOptions,
  ) => Animation;
};

type ShareInstance = ViewTransitionInstance & {
  old: AnimatablePseudo;
  new: AnimatablePseudo;
};

/**
 * Imperative shared-element morph (React ViewTransition `onShare` pattern).
 * @see https://react.dev/reference/react/ViewTransition#animating-with-javascript
 */
export function animateProductHeroShare(instance: ViewTransitionInstance) {
  const { old, new: target } = instance as ShareInstance;
  if (typeof target?.animate !== 'function') return;

  const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const expand = target.animate(
    [{ transform: 'scale(0.94)' }, { transform: 'scale(1)' }],
    { duration: 420, easing, fill: 'both' },
  );

  const fade =
    typeof old?.animate === 'function'
      ? old.animate([{ opacity: 1 }, { opacity: 0.4 }], { duration: 320, easing: 'ease-out', fill: 'both' })
      : undefined;

  return () => {
    expand.cancel();
    fade?.cancel();
  };
}
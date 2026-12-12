import type { ReactNode } from 'react';
import Animated, { Easing, FadeIn, FadeInDown } from 'react-native-reanimated';

import { motion, useReduceMotion } from '@/theme';

type Variant = 'rise' | 'fade';

/** Delayed enter animation for list sections (profile, settings, etc.). */
export function Stagger({
  index,
  children,
  variant = 'rise',
}: {
  index: number;
  children: ReactNode;
  variant?: Variant;
}) {
  const reduceMotion = useReduceMotion();
  const delay = index * motion.stagger;
  const base = { duration: motion.enterMs, easing: Easing.out(Easing.cubic), delay };
  const entering = reduceMotion
    ? undefined
    : variant === 'fade'
      ? FadeIn.duration(base.duration).easing(base.easing).delay(delay)
      : FadeInDown.duration(base.duration).easing(base.easing).delay(delay);

  return <Animated.View entering={entering}>{children}</Animated.View>;
}

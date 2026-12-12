import type { ReactNode } from 'react';
import { ViewTransition } from 'react';
import { Platform, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { useReduceMotion } from '@/theme/appearance';

import { animateProductHeroShare, PRODUCT_HERO_REANIMATED, productHeroTag } from './productHeroTransition';

type Props = {
  productId: string;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

export { productHeroTag };

export function ProductHeroShell({ productId, style, children }: Props) {
  const name = productHeroTag(productId);
  const reduceMotion = useReduceMotion();

  const shell = (
    <Animated.View
      sharedTransitionTag={reduceMotion ? undefined : name}
      sharedTransitionStyle={reduceMotion ? undefined : PRODUCT_HERO_REANIMATED}
      style={[styles.host, style]}
    >
      {children}
    </Animated.View>
  );

  if (Platform.OS !== 'web') return shell;

  return (
    <ViewTransition name={name} default="none" share="none" onShare={animateProductHeroShare}>
      {shell}
    </ViewTransition>
  );
}

const styles = StyleSheet.create({
  host: { overflow: 'hidden' },
});
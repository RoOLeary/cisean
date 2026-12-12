import { Check, ShoppingBag } from 'lucide-react-native';
import { useEffect } from 'react';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { PressableScale } from '@/components/ui';
import { selectCartQty, useStore } from '@/store';
import { icon, lightPalette, motion, useColors, useThemedStyles } from '@/theme';

type Props = {
  productId: string;
  size?: number;
};

export function QuickAddCartButton({ productId, size = 36 }: Props) {
  const c = useColors();
  const inCart = useStore(selectCartQty(productId)) > 0;
  const toggleCartItem = useStore((s) => s.toggleCartItem);
  const pop = useSharedValue(1);

  const styles = useThemedStyles((palette) => ({
    btn: {
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
    },
    btnIdle: {
      backgroundColor: palette.white,
      borderColor: palette.line,
    },
    btnActive: {
      backgroundColor: palette.blue,
      borderColor: palette.blue,
    },
    inner: {
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      height: '100%',
    },
  }));

  useEffect(() => {
    if (inCart) pop.set(withSpring(1.12, motion.pressSpring));
    const t = setTimeout(() => pop.set(withSpring(1, motion.pressSpring)), 120);
    return () => clearTimeout(t);
  }, [inCart, pop]);

  const popStyle = useAnimatedStyle(() => ({ transform: [{ scale: pop.get() }] }));

  return (
    <PressableScale
      onPress={() => toggleCartItem(productId)}
      style={[
        styles.btn,
        { width: size, height: size, borderRadius: size / 2 },
        inCart ? styles.btnActive : styles.btnIdle,
      ]}
      pressedBg={inCart ? c.blueDark : c.blueLight}
      accessibilityLabel={inCart ? 'Remove from bag' : 'Add to bag'}
      accessibilityState={{ selected: inCart }}
    >
      <Animated.View style={[styles.inner, popStyle]}>
        {inCart ? (
          <Check size={icon.sm} color={lightPalette.white} strokeWidth={icon.strokeWidthInline} />
        ) : (
          <ShoppingBag size={icon.sm} color={c.blue} strokeWidth={icon.strokeWidth} />
        )}
      </Animated.View>
    </PressableScale>
  );
}
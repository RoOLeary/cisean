import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';

import { SectionLabel } from '@/components/ui';
import type { Product } from '@/store/types';
import { space } from '@/theme';

import { ProductCarouselCard } from './ProductCarouselCard';
import {
  PRODUCT_CAROUSEL_CARD_WIDTH,
  PRODUCT_TILE_CART_BLEED,
  STORE_H_PAD,
  STORE_ITEM_GAP,
} from './spacing';

type Props = {
  title: string;
  products: Product[];
};

export function ProductCarousel({ title, products }: Props) {
  const scrollX = useSharedValue(0);
  const stride = PRODUCT_CAROUSEL_CARD_WIDTH + STORE_ITEM_GAP;

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollX.set(e.contentOffset.x);
    },
  });

  if (!products.length) return null;

  return (
    <View style={styles.wrap} collapsable={false}>
      <View style={styles.label}>
        <SectionLabel>{title}</SectionLabel>
      </View>
      <Animated.ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={stride}
        contentContainerStyle={styles.track}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        {products.map((product, index) => (
          <ProductCarouselCard
            key={product.id}
            product={product}
            index={index}
            cardWidth={PRODUCT_CAROUSEL_CARD_WIDTH}
            scrollX={scrollX}
            stride={stride}
            trailingGap={index < products.length - 1 ? STORE_ITEM_GAP : 0}
            stackOrder={products.length - index}
          />
        ))}
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space.sm, overflow: 'visible' },
  label: { paddingHorizontal: STORE_H_PAD },
  track: {
    paddingHorizontal: STORE_H_PAD,
    paddingTop: PRODUCT_TILE_CART_BLEED,
    paddingBottom: space.xxs,
  },
});
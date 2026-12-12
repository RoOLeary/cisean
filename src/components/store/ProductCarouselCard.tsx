import { Text, View } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';

import { Badge, Card, PressableScale } from '@/components/ui';
import type { Product } from '@/store/types';
import { space, type, useThemedStyles } from '@/theme';

import { navigateToProduct } from './navigateToProduct';
import { ProductThumbnail } from './ProductThumbnail';
import { QuickAddCartButton } from './QuickAddCartButton';
import { PRODUCT_TILE_CART_OFFSET, PRODUCT_TILE_CART_Z_INDEX } from './spacing';

type Props = {
  product: Product;
  index: number;
  cardWidth: number;
  scrollX: SharedValue<number>;
  stride: number;
  trailingGap: number;
  /** Earlier carousel items stack above later ones so corner controls are not clipped. */
  stackOrder: number;
};

export function ProductCarouselCard({
  product,
  index,
  cardWidth,
  scrollX,
  stride,
  trailingGap,
  stackOrder,
}: Props) {
  const styles = useThemedStyles((c) => ({
    card: { padding: space.sm, gap: space.xs, minHeight: 228, overflow: 'visible', zIndex: 1 },
    thumb: { width: '100%', height: 108, borderRadius: 14, overflow: 'visible' },
    thumbImage: { width: '100%', height: 108, borderRadius: 14 },
    cartBtn: {
      position: 'absolute',
      ...PRODUCT_TILE_CART_OFFSET,
      zIndex: PRODUCT_TILE_CART_Z_INDEX,
      elevation: PRODUCT_TILE_CART_Z_INDEX,
    },
    name: { ...type.bodySemibold, color: c.navy },
    sub: { ...type.caption, color: c.slate },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    price: { ...type.bodySemibold, color: c.navy },
    rating: { ...type.captionMedium, color: c.slate },
  }));

  const animStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * stride, index * stride, (index + 1) * stride];
    const scale = interpolate(scrollX.get(), input, [0.97, 1, 0.97], Extrapolation.CLAMP);
    const opacity = interpolate(scrollX.get(), input, [0.88, 1, 0.88], Extrapolation.CLAMP);
    return { transform: [{ scale }], opacity };
  });

  return (
    <Animated.View
      style={[
        { width: cardWidth, marginRight: trailingGap, overflow: 'visible', zIndex: stackOrder },
        animStyle,
      ]}
    >
      <PressableScale
        onPress={() => navigateToProduct(product.id)}
        accessibilityRole="button"
        accessibilityLabel={product.name}
      >
        <Card style={styles.card}>
          <View style={styles.thumb}>
            <ProductThumbnail
              productId={product.id}
              categoryId={product.categoryId}
              name={product.name}
              imageUrl={product.imageUrl}
              heroTransition
              style={styles.thumbImage}
            />
            <View style={styles.cartBtn} pointerEvents="box-none">
              <QuickAddCartButton productId={product.id} size={34} />
            </View>
          </View>
          {product.badge ? <Badge label={product.badge} tone="accent" /> : null}
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          <Text style={styles.sub} numberOfLines={1}>
            {product.subtitle}
          </Text>
          <View style={styles.row}>
            <Text style={styles.price}>€{product.price}</Text>
            <Text style={styles.rating}>★ {product.rating.toFixed(1)}</Text>
          </View>
        </Card>
      </PressableScale>
    </Animated.View>
  );
}
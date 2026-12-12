import { Text, View } from 'react-native';

import { Badge, Card, PressableScale } from '@/components/ui';
import type { Product } from '@/store/types';
import { space, type, useThemedStyles } from '@/theme';

import { navigateToProduct } from './navigateToProduct';
import { ProductThumbnail } from './ProductThumbnail';
import { QuickAddCartButton } from './QuickAddCartButton';
import { PRODUCT_TILE_CART_OFFSET, PRODUCT_TILE_CART_Z_INDEX } from './spacing';

type Props = { product: Product; index: number };

export function ProductCard({ product }: Props) {
  const styles = useThemedStyles((c) => ({
    press: { flex: 1, zIndex: 1, overflow: 'visible' },
    card: { padding: space.sm, gap: space.xs, flex: 1, overflow: 'visible', zIndex: 1 },
    thumb: { width: '100%', height: 96, borderRadius: 14, overflow: 'visible' },
    thumbImage: { width: '100%', height: 96, borderRadius: 14 },
    meta: { gap: space.xxs, flex: 1 },
    name: { ...type.bodySemibold, color: c.navy },
    sub: { ...type.caption, color: c.slate },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: space.xs },
    price: { ...type.bodySemibold, color: c.navy },
    rating: { ...type.captionMedium, color: c.slate },
    cartBtn: {
      position: 'absolute',
      ...PRODUCT_TILE_CART_OFFSET,
      zIndex: PRODUCT_TILE_CART_Z_INDEX,
      elevation: PRODUCT_TILE_CART_Z_INDEX,
    },
  }));

  return (
    <PressableScale
      onPress={() => navigateToProduct(product.id)}
      style={styles.press}
      accessibilityRole="button"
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
            <QuickAddCartButton productId={product.id} />
          </View>
        </View>
        <View style={styles.meta}>
          {product.badge ? <Badge label={product.badge} tone="accent" /> : null}
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          <Text style={styles.sub}>{product.subtitle}</Text>
          <View style={styles.row}>
            <Text style={styles.price}>€{product.price}</Text>
            <Text style={styles.rating}>★ {product.rating.toFixed(1)}</Text>
          </View>
        </View>
      </Card>
    </PressableScale>
  );
}
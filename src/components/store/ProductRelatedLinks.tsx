import { ChevronRight } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { Card, PressableScale, SectionLabel } from '@/components/ui';
import type { Product } from '@/store/types';
import { icon, space, type, useColors, useThemedStyles } from '@/theme';

import { navigateToProduct } from './navigateToProduct';
import { ProductThumbnail } from './ProductThumbnail';

type Props = { products: Product[] };

export function ProductRelatedLinks({ products }: Props) {
  const c = useColors();
  const styles = useThemedStyles((palette) => ({
    wrap: { gap: space.sm },
    card: { padding: 0, overflow: 'hidden' as const },
    divider: { height: 1, backgroundColor: palette.line, marginLeft: space.lg + 44 + space.md },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.md,
      paddingHorizontal: space.lg,
      paddingVertical: space.md,
    },
    thumb: { width: 44, height: 44 },
    copy: { flex: 1, minWidth: 0 },
    name: { ...type.bodySemibold, color: palette.navy },
    sub: { ...type.caption, color: palette.slate },
    price: { ...type.bodyMedium, color: palette.navy },
  }));

  if (!products.length) return null;

  return (
    <View style={styles.wrap}>
      <SectionLabel>You may also like</SectionLabel>
      <Card style={styles.card}>
        {products.map((p, i) => (
          <View key={p.id}>
            {i > 0 ? <View style={styles.divider} /> : null}
            <PressableScale
              onPress={() => navigateToProduct(p.id)}
              pressedBg={c.tint}
              style={styles.row}
              accessibilityLabel={`View ${p.name}`}
            >
              <ProductThumbnail
                productId={p.id}
                categoryId={p.categoryId}
                name={p.name}
                imageUrl={p.imageUrl}
                style={styles.thumb}
                borderRadius={10}
              />
              <View style={styles.copy}>
                <Text style={styles.name} numberOfLines={1}>
                  {p.name}
                </Text>
                <Text style={styles.sub} numberOfLines={1}>
                  {p.subtitle}
                </Text>
              </View>
              <Text style={styles.price}>€{p.price}</Text>
              <ChevronRight size={icon.inline} color={c.slate} strokeWidth={icon.strokeWidth} />
            </PressableScale>
          </View>
        ))}
      </Card>
    </View>
  );
}
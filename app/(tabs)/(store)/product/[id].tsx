import { router, useLocalSearchParams } from 'expo-router';
import { MessageCircle } from 'lucide-react-native';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CartHeaderButton } from '@/components/store/CartHeaderButton';
import { ProductAddToBagBar, PRODUCT_ADD_BAR_HEIGHT } from '@/components/store/ProductAddToBagBar';
import { ProductAssistantFab } from '@/components/store/ProductAssistantFab';
import { ProductRelatedLinks } from '@/components/store/ProductRelatedLinks';
import { ProductReviewsSection } from '@/components/store/ProductReviewsSection';
import { ProductThumbnail } from '@/components/store/ProductThumbnail';
import { Badge, ScreenHeader, ThemedScreen } from '@/components/ui';
import { relatedProducts } from '@/data/storeCatalog';
import { useProduct, useStore } from '@/store';
import { space, type, useThemedStyles } from '@/theme';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = useProduct(id);
  const all = useStore((s) => s.products);
  const insets = useSafeAreaInsets();
  const barInset = PRODUCT_ADD_BAR_HEIGHT + Math.max(insets.bottom, space.md);
  const styles = useThemedStyles((c) => ({
    content: { padding: space.lg, gap: space.lg, paddingBottom: barInset + 72 },
    hero: { width: '100%', height: 280, borderRadius: 20 },
    title: { ...type.heroTitle, color: c.navy },
    sub: { ...type.body, color: c.slate },
    priceRow: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const },
    price: { ...type.greeting, color: c.navy },
    rating: { ...type.captionMedium, color: c.slate },
    body: { ...type.body, color: c.slate },
  }));

  if (!product) {
    return (
      <ThemedScreen>
        <ScreenHeader title="Product" right={<CartHeaderButton />} />
        <View style={{ padding: space.lg }}>
          <Text style={styles.sub}>This product is not in the demo catalog.</Text>
        </View>
      </ThemedScreen>
    );
  }

  const related = relatedProducts(all, product, 4);

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Catalog" title={product.name} right={<CartHeaderButton />} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ProductThumbnail
          productId={product.id}
          categoryId={product.categoryId}
          name={product.name}
          imageUrl={product.imageUrl}
          style={styles.hero}
          borderRadius={20}
          heroTransition
        />
        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.sub}>{product.subtitle}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>€{product.price.toFixed(0)}</Text>
          <Text style={styles.rating}>★ {product.rating.toFixed(1)}</Text>
        </View>
        {product.badge ? <Badge label={product.badge} tone="accent" /> : null}
        <Text style={styles.body}>
          Demo copy — use this screen to wire your PDP, variants, and fulfillment rules.
        </Text>
        <ProductReviewsSection product={product} />
        <ProductRelatedLinks products={related} />
      </ScrollView>
      <ProductAddToBagBar product={product} bottomInset={insets.bottom} />
      <ProductAssistantFab
        icon={MessageCircle}
        accessibilityLabel="Ask about this product"
        bottom={barInset}
        onPress={() =>
          router.push({ pathname: '/chat/[id]', params: { id: 'support', productId: product.id } })
        }
      />
    </ThemedScreen>
  );
}
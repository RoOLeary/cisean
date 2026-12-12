import { router } from 'expo-router';
import { ShoppingBag } from 'lucide-react-native';
import { useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { AuthButton } from '@/components/auth/AuthButton';
import { CartLineRow } from '@/components/cart/CartLineRow';
import { Card, EmptyState, ScreenHeader, SectionLabel, ThemedScreen } from '@/components/ui';
import { useCartEntries, useStore } from '@/store';
import { space, type, useThemedStyles } from '@/theme';

export function CartScreenView() {
  const entries = useCartEntries();
  const subtotal = useMemo(
    () => entries.reduce((sum, { product, qty }) => sum + product.price * qty, 0),
    [entries],
  );
  const clearCart = useStore((s) => s.clearCart);
  const styles = useThemedStyles((c) => ({
    content: { padding: space.lg, gap: space.lg, paddingBottom: space.xxl },
    summary: { padding: space.lg, gap: space.sm },
    row: { flexDirection: 'row' as const, justifyContent: 'space-between' as const },
    label: { ...type.body, color: c.slate },
    total: { ...type.heroTitle, color: c.navy },
    list: { gap: space.md },
  }));

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Checkout" title="Your bag" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {entries.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="Bag is empty"
            subtitle="Browse the shop and tap Add to bag on any product."
          />
        ) : (
          <>
            <View>
              <SectionLabel>{`Items (${entries.length})`}</SectionLabel>
              <View style={styles.list}>
                {entries.map(({ product, qty }) => (
                  <CartLineRow key={product.id} product={product} qty={qty} />
                ))}
              </View>
            </View>
            <Card style={styles.summary}>
              <View style={styles.row}>
                <Text style={styles.label}>Subtotal</Text>
                <Text style={styles.total}>€{subtotal.toFixed(0)}</Text>
              </View>
              <Text style={styles.label}>Demo storefront — no payment is collected.</Text>
              <AuthButton label="Continue shopping" onPress={() => router.back()} />
              <AuthButton label="Clear bag" variant="ghost" onPress={() => clearCart()} />
            </Card>
          </>
        )}
      </ScrollView>
    </ThemedScreen>
  );
}
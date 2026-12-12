import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import { OrderStatusBadge } from '@/components/orders/OrderStatusBadge';
import { ProductThumbnail } from '@/components/store/ProductThumbnail';
import { AuthButton } from '@/components/auth/AuthButton';
import { Card, ScreenHeader, SectionLabel, ThemedScreen } from '@/components/ui';
import { orders, orderStatusLabel } from '@/data/orders';
import { space, type, useThemedStyles } from '@/theme';

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const order = orders.find((o) => o.id === id);
  const styles = useThemedStyles((c) => ({
    content: { padding: space.lg, gap: space.lg, paddingBottom: space.xxl },
    summary: { padding: space.lg, gap: space.md },
    metaRow: { flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'flex-start' as const },
    number: { ...type.heroTitle, color: c.navy },
    placed: { ...type.caption, color: c.slate, marginTop: space.xxs },
    eta: { ...type.captionMedium, color: c.blue, marginTop: space.sm },
    lineCard: { padding: space.md, gap: space.md },
    lineRow: { flexDirection: 'row' as const, gap: space.md, alignItems: 'center' as const },
    thumb: { width: 56, height: 56, borderRadius: 12 },
    lineMeta: { flex: 1, gap: space.xxs },
    lineName: { ...type.bodySemibold, color: c.navy },
    lineSub: { ...type.caption, color: c.slate },
    lineQty: { ...type.captionMedium, color: c.slate },
    linePrice: { ...type.bodySemibold, color: c.navy },
    totalRow: { flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'center' as const },
    totalLabel: { ...type.body, color: c.slate },
    total: { ...type.heroTitle, color: c.navy },
    foot: { ...type.caption, color: c.slate },
  }));

  if (!order) {
    return (
      <ThemedScreen>
        <ScreenHeader title="Order" />
        <View style={{ padding: space.lg }}>
          <Text style={styles.foot}>We could not find that order in the demo data.</Text>
        </View>
      </ThemedScreen>
    );
  }

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Order" title={order.number} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.summary}>
          <View style={styles.metaRow}>
            <View>
              <Text style={styles.number}>{order.number}</Text>
              <Text style={styles.placed}>Placed {order.placedAt}</Text>
            </View>
            <OrderStatusBadge status={order.status} label={orderStatusLabel[order.status]} />
          </View>
          {order.eta ? <Text style={styles.eta}>{order.eta}</Text> : null}
        </Card>

        <View>
          <SectionLabel>Items</SectionLabel>
          <View style={{ gap: space.md }}>
            {order.lines.map((line) => (
              <Card key={`${line.productId}-${line.name}`} style={styles.lineCard}>
                <View style={styles.lineRow}>
                  <ProductThumbnail productId={line.productId} name={line.name} style={styles.thumb} />
                  <View style={styles.lineMeta}>
                    <Text style={styles.lineName}>{line.name}</Text>
                    <Text style={styles.lineSub}>{line.subtitle}</Text>
                    <Text style={styles.lineQty}>Qty {line.quantity}</Text>
                  </View>
                  <Text style={styles.linePrice}>€{(line.unitPrice * line.quantity).toFixed(2)}</Text>
                </View>
              </Card>
            ))}
          </View>
        </View>

        <Card style={styles.summary}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total paid</Text>
            <Text style={styles.total}>€{order.total.toFixed(2)}</Text>
          </View>
          <Text style={styles.foot}>Demo storefront — returns and labels are simulated in support chat.</Text>
          <AuthButton
            label="Message support"
            onPress={() => router.push({ pathname: '/chat/[id]', params: { id: 'support' } })}
          />
          <AuthButton
            label="Start a return"
            variant="ghost"
            onPress={() => router.push({ pathname: '/chat/[id]', params: { id: 'support', orderId: order.id } })}
          />
        </Card>
      </ScrollView>
    </ThemedScreen>
  );
}
import { Package } from 'lucide-react-native';
import { ScrollView, View } from 'react-native';

import { OrderCard } from '@/components/orders/OrderCard';
import { EmptyState, ScreenHeader, SectionLabel, ThemedScreen } from '@/components/ui';
import { orders } from '@/data/orders';
import { space, useThemedStyles } from '@/theme';

export default function OrdersScreen() {
  const styles = useThemedStyles(() => ({
    content: { padding: space.lg, gap: space.md, paddingBottom: space.xxl },
  }));

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Account" title="Your orders" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {orders.length === 0 ? (
          <EmptyState
            icon={Package}
            title="No orders yet"
            subtitle="When you place an order in the demo, it will show up here."
          />
        ) : (
          <View>
            <SectionLabel>Recent</SectionLabel>
            <View style={{ gap: space.md }}>
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </ThemedScreen>
  );
}
import { router } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { ProductThumbnail } from '@/components/store/ProductThumbnail';
import { Card, PressableScale } from '@/components/ui';
import type { Order } from '@/data/orders';
import { orderStatusLabel } from '@/data/orders';
import { colors, icon, space, type } from '@/theme';
import { OrderStatusBadge } from './OrderStatusBadge';

type Props = { order: Order; divider?: boolean };

export function OrderCard({ order }: Props) {
  const preview = order.lines[0];
  const more = order.lines.length - 1;

  return (
    <PressableScale
      onPress={() => router.push({ pathname: '/order/[id]', params: { id: order.id } })}
      accessibilityRole="button"
      accessibilityLabel={`Order ${order.number}`}
    >
      <Card style={styles.card}>
        <View style={styles.header}>
          <View style={styles.meta}>
            <Text style={styles.number}>{order.number}</Text>
            <Text style={styles.date}>Placed {order.placedAt}</Text>
          </View>
          <OrderStatusBadge status={order.status} label={orderStatusLabel[order.status]} />
        </View>
        <View style={styles.body}>
          {preview ? (
            <ProductThumbnail productId={preview.productId} name={preview.name} style={styles.thumb} />
          ) : null}
          <View style={styles.lines}>
            <Text style={styles.itemName} numberOfLines={1}>
              {preview?.name}
              {more > 0 ? ` + ${more} more` : ''}
            </Text>
            {order.eta ? <Text style={styles.eta}>{order.eta}</Text> : null}
            <Text style={styles.total}>€{order.total.toFixed(2)}</Text>
          </View>
          <ChevronRight size={icon.inline} color={colors.slate} strokeWidth={icon.strokeWidth} />
        </View>
      </Card>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: { padding: space.lg, gap: space.md },
  header: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: space.sm },
  meta: { gap: space.xxs },
  number: { ...type.bodySemibold, color: colors.navy },
  date: { ...type.caption, color: colors.slate },
  body: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  thumb: { width: 48, height: 48, borderRadius: 12 },
  lines: { flex: 1, gap: space.xxs },
  itemName: { ...type.body, color: colors.navy },
  eta: { ...type.captionMedium, color: colors.blue },
  total: { ...type.bodySemibold, color: colors.navy, marginTop: space.xs },
});
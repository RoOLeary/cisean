import { Badge, type BadgeTone } from '@/components/ui';
import type { OrderStatus } from '@/data/orders';

const tones: Record<OrderStatus, BadgeTone> = {
  processing: 'warn',
  shipped: 'accent',
  delivered: 'success',
  cancelled: 'neutral',
};

export function OrderStatusBadge({ status, label }: { status: OrderStatus; label: string }) {
  return <Badge label={label} tone={tones[status]} />;
}
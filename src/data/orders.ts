export type OrderStatus = 'processing' | 'shipped' | 'delivered' | 'cancelled';

export type OrderLine = {
  productId: string;
  name: string;
  subtitle: string;
  quantity: number;
  unitPrice: number;
};

export type Order = {
  id: string;
  number: string;
  status: OrderStatus;
  placedAt: string;
  eta?: string;
  total: number;
  lines: OrderLine[];
};

export const orders: Order[] = [
  {
    id: 'ord-10482',
    number: '#10482',
    status: 'shipped',
    placedAt: '8 Dec 2025',
    eta: 'Thu 12 Dec',
    total: 170,
    lines: [
      { productId: 'sku-101', name: 'Linen weekender', subtitle: 'Sand · One size', quantity: 1, unitPrice: 128 },
      { productId: 'sku-106', name: 'Cable organizer', subtitle: 'Recycled felt', quantity: 1, unitPrice: 19 },
    ],
  },
  {
    id: 'ord-10401',
    number: '#10401',
    status: 'delivered',
    placedAt: '21 Nov 2025',
    total: 96,
    lines: [
      { productId: 'sku-108', name: 'Crossbody bag', subtitle: 'Olive · Adjustable strap', quantity: 1, unitPrice: 96 },
    ],
  },
  {
    id: 'ord-10388',
    number: '#10388',
    status: 'processing',
    placedAt: '10 Dec 2025',
    eta: 'Ships by 14 Dec',
    total: 42,
    lines: [{ productId: 'sku-102', name: 'Studio mug set', subtitle: 'Matte white · Set of 2', quantity: 1, unitPrice: 42 }],
  },
];

export const orderStatusLabel: Record<OrderStatus, string> = {
  processing: 'Processing',
  shipped: 'In transit',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};
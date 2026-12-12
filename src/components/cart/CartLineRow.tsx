import { router } from 'expo-router';
import { Minus, Plus, Trash2 } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { ProductThumbnail } from '@/components/store/ProductThumbnail';
import { Card, IconButton, PressableScale } from '@/components/ui';
import type { Product } from '@/store/types';
import { useStore } from '@/store';
import { icon, radius, space, type, useColors, useThemedStyles } from '@/theme';

type Props = { product: Product; qty: number };

const STEP = 36;

function useCartLineStyles() {
  return useThemedStyles((c) => ({
    card: { padding: space.md, gap: space.md },
    main: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start' },
    thumb: { width: 56, height: 56, borderRadius: radius.field },
    meta: { flex: 1, gap: space.xxs },
    name: { ...type.bodySemibold, color: c.navy },
    sub: { ...type.caption, color: c.slate },
    lineTotal: { ...type.bodySemibold, color: c.navy, marginTop: space.xs },
    controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    stepper: {
      flexDirection: 'row',
      alignItems: 'center',
      height: STEP + space.xs,
      paddingHorizontal: space.xxs,
      borderRadius: radius.pill,
      borderWidth: 1,
      borderColor: c.line,
      backgroundColor: c.white,
      overflow: 'hidden' as const,
    },
    stepHit: {
      width: STEP,
      height: STEP,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.pill,
    },
    stepHitPressed: { backgroundColor: c.tint },
    qty: {
      ...type.bodySemibold,
      color: c.navy,
      minWidth: 28,
      textAlign: 'center',
      fontVariant: ['tabular-nums'],
    },
    removeBtn: { width: 40, height: 40 },
  }));
}

function StepperHit({
  icon: Icon,
  accessibilityLabel,
  onPress,
}: {
  icon: LucideIcon;
  accessibilityLabel: string;
  onPress: () => void;
}) {
  const c = useColors();
  const styles = useCartLineStyles();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [styles.stepHit, pressed && styles.stepHitPressed]}
    >
      <Icon size={icon.sm} color={c.navy} strokeWidth={icon.strokeWidth} />
    </Pressable>
  );
}

export function CartLineRow({ product, qty }: Props) {
  const styles = useCartLineStyles();
  const setCartLineQty = useStore((s) => s.setCartLineQty);
  const addToCart = useStore((s) => s.addToCart);

  const lineTotal = product.price * qty;

  return (
    <Card style={styles.card}>
      <PressableScale
        onPress={() => router.push({ pathname: '/(tabs)/(store)/product/[id]', params: { id: product.id } })}
        style={styles.main}
        accessibilityRole="button"
        accessibilityLabel={product.name}
      >
        <ProductThumbnail
          productId={product.id}
          categoryId={product.categoryId}
          name={product.name}
          imageUrl={product.imageUrl}
          style={styles.thumb}
        />
        <View style={styles.meta}>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          <Text style={styles.sub}>{product.subtitle}</Text>
          <Text style={styles.lineTotal}>€{lineTotal.toFixed(2)}</Text>
        </View>
      </PressableScale>
      <View style={styles.controls}>
        <View style={styles.stepper}>
          <StepperHit
            icon={Minus}
            accessibilityLabel="Decrease quantity"
            onPress={() => setCartLineQty(product.id, qty - 1)}
          />
          <Text style={styles.qty}>{qty}</Text>
          <StepperHit
            icon={Plus}
            accessibilityLabel="Increase quantity"
            onPress={() => addToCart(product.id)}
          />
        </View>
        <IconButton
          icon={Trash2}
          accessibilityLabel="Remove from bag"
          onPress={() => setCartLineQty(product.id, 0)}
          style={styles.removeBtn}
        />
      </View>
    </Card>
  );
}
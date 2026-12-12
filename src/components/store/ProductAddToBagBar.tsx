import { router } from 'expo-router';
import { Minus, Plus } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import { AuthButton } from '@/components/auth/AuthButton';
import { CART_HREF } from '@/navigation/storeRoutes';
import { selectCartQty, useStore } from '@/store';
import type { Product } from '@/store/types';
import { icon, radius, shadowCard, size, space, type, useColors, useThemedStyles } from '@/theme';

export const PRODUCT_ADD_BAR_HEIGHT = size.touch + space.md * 2 + size.hairline;

type Props = {
  product: Product;
  bottomInset: number;
};

function StepHit({
  label,
  onPress,
  disabled,
  children,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  const c = useColors();
  const hit = useThemedStyles((palette) => ({
    step: {
      width: size.touch - 4,
      height: size.touch - 4,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      borderRadius: radius.pill,
    },
    pressed: { backgroundColor: palette.tint },
  }));

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [hit.step, pressed && hit.pressed, disabled && { opacity: 0.4 }]}
    >
      {children}
    </Pressable>
  );
}

export function ProductAddToBagBar({ product, bottomInset }: Props) {
  const c = useColors();
  const qty = useStore(selectCartQty(product.id));
  const addToCart = useStore((s) => s.addToCart);
  const setCartLineQty = useStore((s) => s.setCartLineQty);

  const styles = useThemedStyles((palette) => ({
    bar: {
      position: 'absolute' as const,
      left: 0,
      right: 0,
      bottom: 0,
      paddingHorizontal: space.lg,
      paddingTop: space.md,
      gap: space.md,
      backgroundColor: palette.surface,
      borderTopWidth: size.hairline,
      borderTopColor: palette.line,
      ...shadowCard,
    },
    row: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.md },
    priceBlock: { minWidth: 72 },
    price: { ...type.greeting, color: palette.navy },
    priceHint: { ...type.caption, color: palette.slate },
    stepper: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      borderRadius: radius.pill,
      borderWidth: size.hairline,
      borderColor: palette.line,
      backgroundColor: palette.white,
      paddingHorizontal: space.xxs,
    },
    qty: {
      ...type.bodySemibold,
      color: palette.navy,
      minWidth: 28,
      textAlign: 'center' as const,
      fontVariant: ['tabular-nums'],
    },
    primary: { flex: 1 },
  }));

  const inBag = qty > 0;

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(bottomInset, space.md) }]}>
      <View style={styles.row}>
        <View style={styles.priceBlock}>
          <Text style={styles.price}>€{product.price.toFixed(0)}</Text>
          <Text style={styles.priceHint}>{inBag ? `${qty} in bag` : 'Incl. demo tax'}</Text>
        </View>
        {inBag ? (
          <View style={styles.stepper}>
            <StepHit
              label="Decrease quantity"
              disabled={qty <= 1}
              onPress={() => setCartLineQty(product.id, qty - 1)}
            >
              <Minus size={icon.sm} color={c.navy} strokeWidth={icon.strokeWidth} />
            </StepHit>
            <Text style={styles.qty}>{qty}</Text>
            <StepHit label="Increase quantity" onPress={() => addToCart(product.id)}>
              <Plus size={icon.sm} color={c.navy} strokeWidth={icon.strokeWidth} />
            </StepHit>
          </View>
        ) : null}
      </View>
      {inBag ? (
        <View style={styles.row}>
          <View style={styles.primary}>
            <AuthButton label="View bag" onPress={() => router.push(CART_HREF)} />
          </View>
          <View style={styles.primary}>
            <AuthButton label="Add another" variant="ghost" onPress={() => addToCart(product.id)} />
          </View>
        </View>
      ) : (
        <AuthButton label="Add to bag" onPress={() => addToCart(product.id)} />
      )}
    </View>
  );
}
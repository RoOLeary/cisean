import { router } from 'expo-router';
import { ShoppingBag } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { PressableScale } from '@/components/ui';
import { CART_HREF } from '@/navigation/storeRoutes';
import { useStore } from '@/store';
import { icon, lightPalette, radius, size, type, useColors, useThemedStyles } from '@/theme';

export function CartHeaderButton() {
  const cartCount = useStore((s) => s.cartCount);
  const c = useColors();
  const styles = useThemedStyles((palette) => ({
    button: {
      width: size.iconButton,
      height: size.iconButton,
      borderRadius: radius.pill,
      backgroundColor: palette.white,
      borderWidth: size.hairline,
      borderColor: palette.line,
      alignItems: 'center',
      justifyContent: 'center',
    },
    badge: {
      position: 'absolute',
      top: 4,
      right: 4,
      minWidth: 16,
      height: 16,
      borderRadius: 8,
      backgroundColor: palette.blue,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 3,
    },
    badgeText: { ...type.micro, color: lightPalette.white, fontSize: 9 },
  }));

  return (
    <PressableScale
      accessibilityLabel="Open cart"
      pressedBg={c.tint}
      style={styles.button}
      onPress={() => router.push(CART_HREF)}
    >
      <ShoppingBag size={icon.md} color={c.navy} strokeWidth={icon.strokeWidth} />
      {cartCount > 0 ? (
        <View style={styles.badge} pointerEvents="none">
          <Text style={styles.badgeText}>{cartCount > 9 ? '9+' : cartCount}</Text>
        </View>
      ) : null}
    </PressableScale>
  );
}
import {
  Image,
  StyleSheet,
  Text,
  View,
  type ImageStyle,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors, font } from '@/theme';

import { ProductHeroShell } from './ProductHeroShell';
import { productPlaceholderColor } from './productPlaceholder';

type Props = {
  productId: string;
  categoryId?: string;
  name?: string;
  imageUrl?: string;
  style?: StyleProp<ViewStyle>;
  borderRadius?: number;
  /** Hero shared transition between list + detail (ViewTransition + Reanimated fallback). */
  heroTransition?: boolean;
};

export function ProductThumbnail({
  productId,
  categoryId,
  name,
  imageUrl,
  style,
  borderRadius = 14,
  heroTransition = false,
}: Props) {
  const flat = StyleSheet.flatten(style);
  const radius = flat?.borderRadius ?? borderRadius;
  const height = typeof flat?.height === 'number' ? flat.height : 96;
  const placeholder = productPlaceholderColor(productId, categoryId);
  const initial = (name?.trim()[0] ?? '·').toUpperCase();
  const initialSize = Math.max(14, Math.min(40, Math.round(height * 0.32)));

  const boxStyle: StyleProp<ViewStyle> = [
    styles.base,
    style,
    { borderRadius: radius, overflow: 'hidden' as const },
  ];

  const inner = imageUrl ? (
    <Image
      source={{ uri: imageUrl }}
      style={styles.fill}
      resizeMode="cover"
      accessibilityIgnoresInvertColors
    />
  ) : (
    <View style={[styles.fill, styles.placeholder, { backgroundColor: placeholder }]}>
      <Text style={[styles.initial, { fontSize: initialSize }]} accessibilityElementsHidden>
        {initial}
      </Text>
    </View>
  );

  if (heroTransition) {
    return (
      <ProductHeroShell productId={productId} style={boxStyle}>
        {inner}
      </ProductHeroShell>
    );
  }

  if (imageUrl) {
    return (
      <Image
        source={{ uri: imageUrl }}
        style={[styles.base, style as StyleProp<ImageStyle>, { borderRadius: radius }]}
        resizeMode="cover"
        accessibilityIgnoresInvertColors
      />
    );
  }

  return (
    <View style={[styles.base, styles.placeholder, { backgroundColor: placeholder, borderRadius: radius }, style]}>
      <Text style={[styles.initial, { fontSize: initialSize }]} accessibilityElementsHidden>
        {initial}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { overflow: 'hidden' },
  fill: { ...StyleSheet.absoluteFill },
  placeholder: { alignItems: 'center', justifyContent: 'center' },
  initial: {
    fontFamily: font.semibold,
    color: colors.white,
    opacity: 0.5,
  },
});
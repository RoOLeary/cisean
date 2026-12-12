import { useEffect } from 'react';
import { Text, View, useWindowDimensions } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import { PressableScale } from '@/components/ui';
import type { PromoSlide } from '@/store/types';
import { motion, radius, space, type, useColors, useReduceMotion, useThemedStyles } from '@/theme';

import { STORE_H_PAD, STORE_ITEM_GAP } from './spacing';

type Props = { slides: PromoSlide[]; onCta?: (slide: PromoSlide) => void };

type PromoStyles = ReturnType<typeof usePromoStyles>;

function usePromoStyles() {
  return useThemedStyles((c) => ({
    track: { paddingHorizontal: STORE_H_PAD },
    slide: {
      borderRadius: radius.card,
      padding: space.lg,
      minHeight: 168,
      justifyContent: 'flex-end' as const,
      gap: space.sm,
    },
    ink: { backgroundColor: c.navy },
    accent: { backgroundColor: c.blue },
    slideTitle: { ...type.heroTitle, color: c.inverse, fontSize: 22 },
    slideSubtitle: { ...type.body, color: c.whiteA85 },
    lightText: { color: c.inverse },
    cta: {
      alignSelf: 'flex-start' as const,
      marginTop: space.sm,
      paddingHorizontal: space.md,
      paddingVertical: space.sm,
      borderRadius: radius.pill,
    },
    ctaOnDark: { backgroundColor: c.whiteA20 },
    ctaOnAccent: { backgroundColor: 'rgba(255,255,255,0.22)' },
    ctaText: { color: c.inverse },
    dots: { flexDirection: 'row' as const, justifyContent: 'center' as const, gap: space.xs, marginTop: space.md },
    dot: { height: 6, borderRadius: 3, backgroundColor: c.navy },
  }));
}

export function PromoCarousel({ slides, onCta }: Props) {
  const styles = usePromoStyles();
  const reduceMotion = useReduceMotion();
  const { width } = useWindowDimensions();
  const cardWidth = width - STORE_H_PAD * 2;
  const stride = cardWidth + STORE_ITEM_GAP;
  const x = useSharedValue(0);
  const index = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion || slides.length < 2) return;
    const id = setInterval(() => {
      const next = (Math.round(index.get()) + 1) % slides.length;
      index.set(next);
      x.set(withTiming(next * stride, { duration: motion.enterMs }));
    }, motion.carouselMs);
    return () => clearInterval(id);
  }, [index, reduceMotion, slides.length, stride, x]);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      x.set(e.contentOffset.x);
      index.set(Math.round(e.contentOffset.x / stride));
    },
  });

  return (
    <View>
      <Animated.ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={stride}
        decelerationRate="fast"
        contentContainerStyle={styles.track}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        {slides.map((slide, i) => (
          <Slide
            key={slide.id}
            slide={slide}
            width={cardWidth}
            scrollX={x}
            index={i}
            stride={stride}
            trailingGap={i < slides.length - 1 ? STORE_ITEM_GAP : 0}
            onCta={onCta}
            styles={styles}
          />
        ))}
      </Animated.ScrollView>
      <View style={styles.dots}>
        {slides.map((s, i) => (
          <Dot key={s.id} activeIndex={index} i={i} styles={styles} />
        ))}
      </View>
    </View>
  );
}

function Slide({
  slide,
  width,
  scrollX,
  index,
  stride,
  trailingGap,
  onCta,
  styles,
}: {
  slide: PromoSlide;
  width: number;
  scrollX: SharedValue<number>;
  index: number;
  stride: number;
  trailingGap: number;
  onCta?: (slide: PromoSlide) => void;
  styles: PromoStyles;
}) {
  const c = useColors();
  const style = useAnimatedStyle(() => {
    const input = [(index - 1) * stride, index * stride, (index + 1) * stride];
    const scale = interpolate(scrollX.get(), input, [0.97, 1, 0.97], Extrapolation.CLAMP);
    const opacity = interpolate(scrollX.get(), input, [0.88, 1, 0.88], Extrapolation.CLAMP);
    return { transform: [{ scale }], opacity };
  });

  const dark = slide.tone === 'ink';
  return (
    <Animated.View style={[{ width, marginRight: trailingGap }, style]}>
      <View style={[styles.slide, dark ? styles.ink : styles.accent]}>
        <Text style={[styles.slideTitle, styles.lightText]}>{slide.title}</Text>
        <Text style={styles.slideSubtitle}>{slide.subtitle}</Text>
        <PressableScale
          onPress={() => onCta?.(slide)}
          style={[styles.cta, dark ? styles.ctaOnDark : styles.ctaOnAccent]}
          pressedBg={dark ? c.whiteA20 : 'rgba(255,255,255,0.35)'}
        >
          <Text style={[type.textButton, styles.ctaText]}>{slide.cta}</Text>
        </PressableScale>
      </View>
    </Animated.View>
  );
}

function Dot({
  activeIndex,
  i,
  styles,
}: {
  activeIndex: SharedValue<number>;
  i: number;
  styles: PromoStyles;
}) {
  const style = useAnimatedStyle(() => ({
    width: withTiming(activeIndex.get() === i ? 18 : 6, { duration: motion.toggleMs }),
    opacity: withTiming(activeIndex.get() === i ? 1 : 0.35, { duration: motion.toggleMs }),
  }));
  return <Animated.View style={[styles.dot, style]} />;
}
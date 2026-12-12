import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Lightbulb, Search, ShoppingBag, UserRound, type LucideIcon } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Text, View, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { PressableScale } from '@/components/ui';
import { icon, motion, radius, size, space, type, useColors, useThemedStyles } from '@/theme';

const ICONS: Record<string, LucideIcon> = {
  '(store)': ShoppingBag,
  search: Search,
  knowledge: Lightbulb,
  profile: UserRound,
};

const PILL_TOP = space.sm;

export function BottomNav({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) {
  const c = useColors();
  const styles = useThemedStyles((palette) => ({
    bar: {
      flexDirection: 'row',
      backgroundColor: palette.white,
      borderTopWidth: size.hairline,
      borderTopColor: palette.line,
      paddingTop: PILL_TOP,
    },
    pill: {
      position: 'absolute',
      top: PILL_TOP,
      left: 0,
      width: size.navPillWidth,
      height: size.navPillHeight,
      borderRadius: radius.pill,
      backgroundColor: palette.blueLight,
    },
    item: { flex: 1, alignItems: 'center', gap: space.xs, minHeight: size.touch },
    iconSlot: {
      width: size.navPillWidth,
      height: size.navPillHeight,
      alignItems: 'center',
      justifyContent: 'center',
    },
  }));

  const tabRoutes = state.routes;
  const [width, setWidth] = useState(0);
  const itemWidth = tabRoutes.length ? width / tabRoutes.length : 0;
  const x = useSharedValue(0);
  const ready = useSharedValue(false);

  const visibleIndex = tabRoutes.findIndex((r) => r.key === state.routes[state.index]?.key);

  useEffect(() => {
    if (!itemWidth || visibleIndex < 0) return;
    const target = visibleIndex * itemWidth + (itemWidth - size.navPillWidth) / 2;
    if (ready.get()) {
      x.set(withSpring(target, motion.navSpring));
    } else {
      x.set(target);
      ready.set(true);
    }
  }, [visibleIndex, itemWidth, x, ready]);

  const pillStyle = useAnimatedStyle(() => ({
    opacity: ready.get() ? 1 : 0,
    transform: [{ translateX: x.get() }],
  }));

  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, space.sm) }]} onLayout={onLayout}>
      <Animated.View style={[styles.pill, pillStyle]} pointerEvents="none" />
      {tabRoutes.map((route) => {
        const routeIndex = state.routes.findIndex((r) => r.key === route.key);
        const focused = state.index === routeIndex;
        const options = descriptors[route.key]?.options;
        const label = typeof options?.title === 'string' ? options.title : route.name;
        const Icon = ICONS[route.name] ?? ShoppingBag;
        const tint = focused ? c.blue : c.slate;
        const onPress = () => {
          const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigateToTab(route.key);
        };

        return (
          <PressableScale
            key={route.key}
            onPress={onPress}
            onLongPress={() => emitter.emit({ type: 'tabLongPress', target: route.key })}
            accessibilityRole="tab"
            accessibilityLabel={label}
            accessibilityState={{ selected: focused }}
            style={styles.item}
          >
            <View style={styles.iconSlot}>
              <Icon size={icon.md} color={tint} strokeWidth={icon.strokeWidth} />
            </View>
            <Text style={[focused ? type.captionMedium : type.caption, { color: tint }]}>{label}</Text>
          </PressableScale>
        );
      })}
    </View>
  );
}
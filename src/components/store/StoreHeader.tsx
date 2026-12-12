import { router } from 'expo-router';
import { MessageCircle } from 'lucide-react-native';
import { View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';

import { Avatar, IconButton, PressableScale } from '@/components/ui';
import { useStore } from '@/store';
import { avatarSize, size, space, type, useThemedStyles } from '@/theme';

import { CartHeaderButton } from './CartHeaderButton';

const COLLAPSE_SCROLL = 72;

type Props = {
  /** Pin at top of screen with surface background (store home). */
  sticky?: boolean;
  scrollY?: SharedValue<number>;
};

export function StoreHeader({ sticky, scrollY }: Props) {
  const name = useStore((s) => s.session?.name);
  const displayName = name ?? 'Guest';
  const first = name?.trim().split(/\s+/)[0];
  const eyebrow = first ? `Hi, ${first}` : 'Welcome';

  const styles = useThemedStyles((c) => ({
    wrap: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: space.lg,
    },
    sticky: {
      paddingTop: space.xs,
      paddingBottom: space.sm,
      backgroundColor: c.surface,
      borderBottomWidth: size.hairline,
      borderBottomColor: c.line,
      zIndex: 10,
      elevation: 4,
    },
    leading: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      minWidth: 0,
    },
    avatarSlot: { overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
    avatarHit: { alignItems: 'center', justifyContent: 'center' },
    titles: { flex: 1, minWidth: 0, justifyContent: 'center', overflow: 'visible' },
    eyebrow: { ...type.overline, color: c.slate, overflow: 'hidden' },
    titleGrow: { alignSelf: 'flex-start' as const, transformOrigin: 'left center' as const },
    title: { ...type.greeting, color: c.navy },
    titleAccent: { color: c.blue },
    actions: { flexDirection: 'row', alignItems: 'center', gap: space.xs, flexShrink: 0 },
  }));

  const eyebrowStyle = useAnimatedStyle(() => {
    if (!scrollY) return {};
    const t = interpolate(scrollY.get(), [0, COLLAPSE_SCROLL], [0, 1], Extrapolation.CLAMP);
    return {
      opacity: 1 - t,
      maxHeight: interpolate(t, [0, 1], [18, 0]),
      marginBottom: interpolate(t, [0, 1], [2, 0]),
      transform: [{ translateY: interpolate(t, [0, 1], [0, -4]) }],
    };
  });

  const avatarSlotStyle = useAnimatedStyle(() => {
    if (!scrollY) return { width: 0, opacity: 0, marginRight: 0 };
    const t = interpolate(scrollY.get(), [0, COLLAPSE_SCROLL], [0, 1], Extrapolation.CLAMP);
    return {
      width: interpolate(t, [0, 1], [0, avatarSize.sm]),
      opacity: t,
      marginRight: interpolate(t, [0, 1], [0, space.sm]),
      transform: [{ scale: interpolate(t, [0, 1], [0.85, 1]) }],
    };
  });

  const titleStyle = useAnimatedStyle(() => {
    if (!scrollY) return {};
    const t = interpolate(scrollY.get(), [0, COLLAPSE_SCROLL], [0, 1], Extrapolation.CLAMP);
    return {
      transform: [{ scale: interpolate(t, [0, 1], [1, 1.16]) }],
    };
  });

  return (
    <View style={[styles.wrap, sticky && styles.sticky]}>
      <View style={styles.leading}>
        <Animated.View style={[styles.avatarSlot, avatarSlotStyle]} pointerEvents="box-none">
          <PressableScale
            accessibilityLabel="Open profile"
            onPress={() => router.push('/(tabs)/profile')}
            style={styles.avatarHit}
          >
            <Avatar size="sm" name={displayName} />
          </PressableScale>
        </Animated.View>
        <View style={styles.titles}>
          <Animated.Text style={[styles.eyebrow, eyebrowStyle]} numberOfLines={1}>
            {eyebrow}
          </Animated.Text>
          <Animated.View style={[styles.titleGrow, titleStyle]}>
            <Animated.Text style={styles.title} numberOfLines={1}>
              Cise<Animated.Text style={styles.titleAccent}>án</Animated.Text>
            </Animated.Text>
          </Animated.View>
        </View>
      </View>
      <View style={styles.actions} pointerEvents="box-none">
        <IconButton
          icon={MessageCircle}
          accessibilityLabel="Support chat"
          onPress={() => router.push('/chat/support')}
        />
        <CartHeaderButton />
      </View>
    </View>
  );
}
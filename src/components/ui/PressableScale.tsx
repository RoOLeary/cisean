import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  type GestureResponderEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { colors, motion, withAlpha } from '@/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type PressableScaleProps = Omit<PressableProps, 'style' | 'children'> & {
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
  /** Background colour to fade to while pressed. */
  pressedBg?: string;
  /** Scale while pressed. Defaults to 0.96. */
  scaleTo?: number;
};

export function PressableScale({
  style,
  children,
  pressedBg,
  scaleTo = 0.96,
  onPressIn,
  onPressOut,
  ...rest
}: PressableScaleProps) {
  const scale = useSharedValue(1);
  const pressed = useSharedValue(0);

  const flatBg = StyleSheet.flatten(style)?.backgroundColor;
  const restBg =
    typeof flatBg === 'string' && flatBg !== colors.transparent
      ? flatBg
      : pressedBg
        ? withAlpha(pressedBg, 0)
        : undefined;

  /** Reanimated interpolateColor is fragile with rgba/transparent — scale only unless both ends are hex. */
  const canAnimateBg =
    !!pressedBg &&
    !!restBg &&
    restBg.startsWith('#') &&
    pressedBg.startsWith('#') &&
    typeof flatBg === 'string' &&
    flatBg !== colors.transparent;

  const animatedStyle = useAnimatedStyle(() => {
    if (!canAnimateBg) return { transform: [{ scale: scale.get() }] };
    return {
      transform: [{ scale: scale.get() }],
      backgroundColor: interpolateColor(pressed.get(), [0, 1], [restBg!, pressedBg!]),
    };
  });

  const handlePressIn = (e: GestureResponderEvent) => {
    scale.set(withSpring(scaleTo, motion.pressSpring));
    pressed.set(withTiming(1, { duration: 120 }));
    onPressIn?.(e);
  };

  const handlePressOut = (e: GestureResponderEvent) => {
    scale.set(withSpring(1, motion.pressSpring));
    pressed.set(withTiming(0, { duration: 200 }));
    onPressOut?.(e);
  };

  return (
    <AnimatedPressable
      accessibilityRole="button"
      {...rest}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[style, animatedStyle]}
    >
      {children}
    </AnimatedPressable>
  );
}

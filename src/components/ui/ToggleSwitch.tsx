import { useEffect } from 'react';
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { motion, radius, size, useColors, useThemedStyles } from '@/theme';

import { PressableScale } from './PressableScale';

const PAD = (size.toggleHeight - size.toggleKnob) / 2;
const TRAVEL = size.toggleWidth - size.toggleKnob - PAD * 2;

type Props = { value: boolean; onValueChange: (next: boolean) => void; accessibilityLabel: string };

export function ToggleSwitch({ value, onValueChange, accessibilityLabel }: Props) {
  const c = useColors();
  const styles = useThemedStyles((palette) => ({
    track: {
      width: size.toggleWidth,
      height: size.toggleHeight,
      borderRadius: radius.pill,
      padding: PAD,
      justifyContent: 'center',
    },
    knob: {
      width: size.toggleKnob,
      height: size.toggleKnob,
      borderRadius: radius.pill,
      backgroundColor: palette.inverse,
    },
  }));

  const progress = useSharedValue(value ? 1 : 0);
  const off = c.line;
  const on = c.blue;

  useEffect(() => {
    progress.set(withTiming(value ? 1 : 0, { duration: motion.toggleMs }));
  }, [value, progress]);

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(progress.get(), [0, 1], [off, on]),
  }));
  const knobStyle = useAnimatedStyle(() => ({ transform: [{ translateX: progress.get() * TRAVEL }] }));

  return (
    <PressableScale
      onPress={() => onValueChange(!value)}
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value }}
      hitSlop={(size.touch - size.toggleHeight) / 2}
    >
      <Animated.View style={[styles.track, trackStyle]}>
        <Animated.View style={[styles.knob, knobStyle]} />
      </Animated.View>
    </PressableScale>
  );
}
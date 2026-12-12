import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle, G } from 'react-native-svg';

import { colors, motion, size, type } from '@/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const S = size.ring;
const STROKE = size.ringStroke;
const R = (S - STROKE) / 2;
const C = 2 * Math.PI * R;

/** `value` is 0–100. */
export function ProgressRing({ value }: { value: number }) {
  const progress = useSharedValue(0);
  const target = Math.max(0, Math.min(100, value)) / 100;

  useEffect(() => {
    progress.set(withTiming(target, { duration: motion.ringMs, easing: Easing.out(Easing.cubic) }));
  }, [target, progress]);

  const animatedProps = useAnimatedProps(() => ({ strokeDashoffset: C * (1 - progress.get()) }));

  return (
    <View style={styles.wrap} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: value }}>
      <Svg width={S} height={S}>
        <G rotation={-90} origin={`${S / 2}, ${S / 2}`}>
          <Circle cx={S / 2} cy={S / 2} r={R} stroke={colors.tint} strokeWidth={STROKE} fill="none" />
          <AnimatedCircle
            cx={S / 2}
            cy={S / 2}
            r={R}
            stroke={colors.blue}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={`${C} ${C}`}
            fill="none"
            animatedProps={animatedProps}
          />
        </G>
      </Svg>
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <View style={styles.center}>
          <Text style={styles.score}>{Math.round(value)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: S, height: S },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  score: { ...type.score, color: colors.navy },
});

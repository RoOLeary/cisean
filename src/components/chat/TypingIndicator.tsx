import { useEffect } from 'react';
import { Text, View } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  FadeInUp,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { Avatar } from '@/components/ui';
import { useElapsed } from '@/hooks/useElapsed';
import { motion, radius, size, space, type, useThemedStyles } from '@/theme';

function useTypingStyles() {
  return useThemedStyles((c) => ({
    row: { flexDirection: 'row', alignItems: 'flex-end', gap: space.sm },
    bubble: {
      backgroundColor: c.chatAssistFill,
      borderWidth: size.hairline,
      borderColor: c.line,
      borderRadius: radius.bubble,
      paddingHorizontal: space.md + space.xxs,
      paddingVertical: space.md,
      flex: 1,
      maxWidth: '92%',
      gap: space.xs,
    },
    line: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
    dots: { flexDirection: 'row', gap: space.xs },
    dot: { width: size.dot, height: size.dot, borderRadius: size.dot / 2, backgroundColor: c.blue },
    label: { ...type.caption, color: c.slate, flex: 1 },
    timer: { ...type.caption, color: c.slate, fontVariant: ['tabular-nums'], marginLeft: 'auto' },
    slow: {
      ...type.caption,
      color: c.warnText,
      backgroundColor: c.warnBg,
      alignSelf: 'flex-start',
      paddingHorizontal: space.sm,
      paddingVertical: space.xxs,
      borderRadius: radius.pill,
      overflow: 'hidden' as const,
    },
  }));
}

function Dot({ delay }: { delay: number }) {
  const styles = useTypingStyles();
  const t = useSharedValue(0);

  useEffect(() => {
    t.set(
      withDelay(
        delay,
        withRepeat(withTiming(1, { duration: motion.dotMs, easing: Easing.inOut(Easing.ease) }), -1, true),
      ),
    );
  }, [delay, t]);

  const style = useAnimatedStyle(() => ({
    opacity: interpolate(t.get(), [0, 1], [0.25, 1]),
    transform: [{ translateY: interpolate(t.get(), [0, 1], [0, -2]) }],
  }));

  return <Animated.View style={[styles.dot, style]} />;
}

export function TypingIndicator({ label }: { label: string | null }) {
  const styles = useTypingStyles();
  const elapsed = useElapsed();
  const slow = elapsed > motion.slowAfterMs;

  return (
    <Animated.View entering={FadeInUp.springify()} style={styles.row} accessibilityLabel="Assistant is typing">
      <Avatar size="sm" name="Assistant" accessibilityLabel="Assistant" />
      <View style={styles.bubble}>
        <View style={styles.line}>
          <View style={styles.dots}>
            {[0, 1, 2].map((i) => (
              <Dot key={i} delay={i * motion.dotStagger} />
            ))}
          </View>
          {label ? (
            <Text style={styles.label} numberOfLines={1}>
              {label}
            </Text>
          ) : null}
          <Text style={styles.timer}>{(elapsed / 1000).toFixed(1)}s</Text>
        </View>
        {slow ? (
          <Animated.Text entering={FadeIn} style={styles.slow}>
            Taking longer than usual — still working.
          </Animated.Text>
        ) : null}
      </View>
    </Animated.View>
  );
}
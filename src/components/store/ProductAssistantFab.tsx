import type { LucideIcon } from 'lucide-react-native';
import { useEffect } from 'react';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { PressableScale } from '@/components/ui';
import { icon, lightPalette, motion, radius, shadowCard, size, useColors, useReduceMotion, useThemedStyles } from '@/theme';

type Props = {
  icon: LucideIcon;
  accessibilityLabel: string;
  onPress: () => void;
  bottom: number;
};

/** Floating action control — opens product assistant on a dedicated screen. */
export function ProductAssistantFab({ icon: Icon, accessibilityLabel, onPress, bottom }: Props) {
  const c = useColors();
  const reduceMotion = useReduceMotion();
  const breathe = useSharedValue(1);

  const styles = useThemedStyles((palette) => ({
    anchor: {
      position: 'absolute' as const,
      right: size.touch / 2 - size.iconButton / 2 + 8,
    },
    fab: {
      width: size.iconButton + 8,
      height: size.iconButton + 8,
      borderRadius: radius.pill,
      backgroundColor: palette.blue,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: palette.navy,
      shadowOpacity: 0.18,
      shadowRadius: 12,
      shadowOffset: shadowCard.shadowOffset,
      elevation: 4,
    },
  }));

  useEffect(() => {
    if (reduceMotion) {
      breathe.set(1);
      return;
    }
    breathe.set(
      withRepeat(
        withTiming(1.055, { duration: motion.breatheMs * 1.4, easing: Easing.inOut(Easing.sin) }),
        -1,
        true,
      ),
    );
  }, [breathe, reduceMotion]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: breathe.get() }],
  }));

  return (
    <Animated.View style={[styles.anchor, { bottom }, pulseStyle]}>
      <PressableScale
        onPress={onPress}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="button"
        pressedBg={c.blueDark}
        style={styles.fab}
      >
        <Icon size={icon.md} color={lightPalette.white} strokeWidth={icon.strokeWidthInline} />
      </PressableScale>
    </Animated.View>
  );
}
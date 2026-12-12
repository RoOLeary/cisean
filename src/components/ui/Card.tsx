import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { radius, shadowCard, useThemedStyles } from '@/theme';

type Props = {
  variant?: 'default' | 'field';
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

export function Card({ variant = 'default', style, children }: Props) {
  const styles = useThemedStyles((c) => ({
    card: {
      borderRadius: radius.card,
      borderWidth: 1,
      backgroundColor: c.white,
      borderColor: c.line,
      shadowColor: c.navy,
      shadowOpacity: shadowCard.shadowOpacity,
      shadowRadius: shadowCard.shadowRadius,
      shadowOffset: shadowCard.shadowOffset,
      elevation: shadowCard.elevation,
    },
    field: { borderRadius: radius.field },
  }));

  return <View style={[styles.card, variant === 'field' && styles.field, style]}>{children}</View>;
}
import { ChevronRight, Sparkles, ThumbsUp } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { icon, radius, shadowCard, size, space, type, useColors, useThemedStyles } from '@/theme';

import { PressableScale } from './PressableScale';

type Props = { text: string; votes: number; onPress: () => void };

/** Tappable field card used for quick questions and chat suggestions. */
export function SuggestionCard({ text, votes, onPress }: Props) {
  const c = useColors();
  const styles = useThemedStyles((palette) => ({
    card: {
      backgroundColor: palette.white,
      borderRadius: radius.field,
      borderWidth: size.hairline,
      borderColor: palette.line,
      minHeight: size.fieldMinHeight,
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.md,
      paddingHorizontal: space.lg,
      paddingVertical: space.md,
      shadowColor: palette.navy,
      shadowOpacity: shadowCard.shadowOpacity,
      shadowRadius: shadowCard.shadowRadius,
      shadowOffset: shadowCard.shadowOffset,
      elevation: shadowCard.elevation,
    },
    text: { ...type.bodyMedium, color: palette.navy, flex: 1 },
    votes: { flexDirection: 'row', alignItems: 'center', gap: space.xxs },
    count: { ...type.micro, color: palette.slate },
  }));

  return (
    <PressableScale onPress={onPress} pressedBg={c.tint} style={styles.card} accessibilityLabel={text}>
      <Sparkles size={icon.inline} color={c.blue} strokeWidth={icon.strokeWidth} />
      <Text style={styles.text} numberOfLines={2}>
        {text}
      </Text>
      <View style={styles.votes}>
        <Text style={styles.count}>+{votes}</Text>
        <ThumbsUp size={icon.xs} color={c.orange} strokeWidth={icon.strokeWidthInline} />
      </View>
      <ChevronRight size={icon.inline} color={c.slate} strokeWidth={icon.strokeWidth} />
    </PressableScale>
  );
}
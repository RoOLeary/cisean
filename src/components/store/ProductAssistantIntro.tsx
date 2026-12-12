import { Text, View } from 'react-native';

import { SectionLabel, SuggestionCard } from '@/components/ui';
import { supportSuggestions } from '@/data/mock';
import { useStore } from '@/store';
import { space, type, useThemedStyles } from '@/theme';

type Props = { productName: string };

export function ProductAssistantIntro({ productName }: Props) {
  const send = useStore((s) => s.send);
  const styles = useThemedStyles((c) => ({
    wrap: { gap: space.lg },
    lead: { ...type.body, color: c.navy },
    leadEm: { ...type.bodySemibold, color: c.navy },
    stack: { gap: space.sm },
  }));

  return (
    <View style={styles.wrap}>
      <Text style={styles.lead}>
        Ask about <Text style={styles.leadEm}>{productName}</Text> — sizing, shipping, or your order.
      </Text>
      <View>
        <SectionLabel>For example</SectionLabel>
        <View style={styles.stack}>
          {supportSuggestions.map((q) => (
            <SuggestionCard key={q.text} text={q.text} votes={q.votes} onPress={() => void send('support', q.text)} />
          ))}
        </View>
      </View>
    </View>
  );
}
import { useLocalSearchParams } from 'expo-router';
import { RotateCcw } from 'lucide-react-native';
import { View } from 'react-native';

import { ChatView } from '@/components/chat/ChatView';
import { ProductAssistantIntro } from '@/components/store/ProductAssistantIntro';
import { Pill, ScreenHeader, SectionLabel, SuggestionCard, ThemedScreen } from '@/components/ui';
import { supportSuggestions } from '@/data/mock';
import { useProduct, useStore } from '@/store';
import type { ThreadId } from '@/store/types';
import { space, useThemedStyles } from '@/theme';

function Suggestions() {
  const send = useStore((s) => s.send);
  const styles = useThemedStyles(() => ({
    stack: { gap: space.sm },
  }));

  return (
    <View>
      <SectionLabel>For example</SectionLabel>
      <View style={styles.stack}>
        {supportSuggestions.map((q) => (
          <SuggestionCard key={q.text} text={q.text} votes={q.votes} onPress={() => void send('support', q.text)} />
        ))}
      </View>
    </View>
  );
}

export default function ChatScreen() {
  const { id, productId } = useLocalSearchParams<{ id: string; productId?: string }>();
  const thread: ThreadId = id === 'knowledge' ? 'knowledge' : 'support';
  const product = useProduct(productId);
  const reset = useStore((s) => s.reset);

  const fromProduct = thread === 'support' && !!product;
  const title = fromProduct ? 'Shopping assistant' : thread === 'support' ? 'Support' : 'Help library';
  const eyebrow = fromProduct ? 'Product' : thread === 'support' ? 'Orders & account' : 'Self-serve';
  const intro =
    thread === 'support' && product ? <ProductAssistantIntro productName={product.name} /> : thread === 'support' ? (
      <Suggestions />
    ) : undefined;
  const placeholder =
    fromProduct && product
      ? `Ask about ${product.name}`
      : thread === 'support'
        ? 'Ask about your order'
        : 'Search help articles';

  return (
    <ThemedScreen>
      <ScreenHeader
        eyebrow={eyebrow}
        title={title}
        right={<Pill size="sm" variant="ghostNavy" label="New" icon={RotateCcw} onPress={() => reset(thread)} />}
      />
      <ChatView thread={thread} intro={intro} placeholder={placeholder} autoFocus />
    </ThemedScreen>
  );
}
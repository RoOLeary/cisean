import { Lightbulb, RotateCcw } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { ChatView } from '@/components/chat/ChatView';
import { Card, IconButton, ScreenHeader, SectionLabel, SuggestionCard, ThemedScreen } from '@/components/ui';
import { knowledgeSuggestions } from '@/data/mock';
import { useStore } from '@/store';
import { icon, radius, size, space, type, useColors, useThemedStyles } from '@/theme';

function useHelpStyles() {
  return useThemedStyles((c) => ({
    flex: { flex: 1 },
    intro: { gap: space.lg },
    introCard: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.lg },
    introIcon: {
      width: size.iconButton,
      height: size.iconButton,
      borderRadius: radius.pill,
      backgroundColor: c.blueLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    introTitle: { ...type.bodySemibold, color: c.navy },
    introText: { ...type.caption, color: c.slate, marginTop: space.xxs },
    stack: { gap: space.sm },
  }));
}

function Intro() {
  const c = useColors();
  const styles = useHelpStyles();
  const send = useStore((s) => s.send);
  return (
    <View style={styles.intro}>
      <Card style={styles.introCard}>
        <View style={styles.introIcon}>
          <Lightbulb size={icon.md} color={c.blue} strokeWidth={icon.strokeWidth} />
        </View>
        <View style={styles.flex}>
          <Text style={styles.introTitle}>Shopping assistant</Text>
          <Text style={styles.introText}>
            Ask about sizing, shipping, returns, and products. Replies are canned for the demo — swap in your agent or
            knowledge API.
          </Text>
        </View>
      </Card>
      <View>
        <SectionLabel>Popular questions</SectionLabel>
        <View style={styles.stack}>
          {knowledgeSuggestions.map((q) => (
            <SuggestionCard key={q.text} text={q.text} votes={q.votes} onPress={() => void send('knowledge', q.text)} />
          ))}
        </View>
      </View>
    </View>
  );
}

export default function KnowledgeScreen() {
  const styles = useHelpStyles();
  const reset = useStore((s) => s.reset);

  return (
    <ThemedScreen>
      <ScreenHeader
        eyebrow="Store help"
        title="Assistant"
        onBack={false}
        right={<IconButton icon={RotateCcw} accessibilityLabel="Start over" onPress={() => reset('knowledge')} />}
      />
      <ChatView thread="knowledge" intro={<Intro />} placeholder="Ask the shopping assistant…" />
    </ThemedScreen>
  );
}
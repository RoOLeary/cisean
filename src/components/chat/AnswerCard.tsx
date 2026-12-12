import { ArrowRight, BookOpen, ThumbsUp } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { ConfidenceMeter, Pill } from '@/components/ui';
import { useStore } from '@/store';
import type { AssistantMessage } from '@/store/types';
import { icon, radius, shadowCard, space, type, useColors, useThemedStyles } from '@/theme';

import { useThreadId } from './ThreadContext';

export function AnswerCard({ message }: { message: AssistantMessage }) {
  const c = useColors();
  const styles = useThemedStyles((palette) => ({
    card: {
      backgroundColor: palette.chatAssistFill,
      borderWidth: 1,
      borderColor: palette.line,
      borderRadius: radius.card,
      padding: space.lg,
      gap: space.md,
      shadowColor: '#000000',
      shadowOpacity: shadowCard.shadowOpacity,
      shadowRadius: shadowCard.shadowRadius,
      shadowOffset: shadowCard.shadowOffset,
      elevation: shadowCard.elevation,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: space.md,
      flexWrap: 'wrap',
    },
    title: { ...type.bodySemibold, color: palette.chatAssistInk, flexShrink: 1 },
    body: { ...type.body, color: palette.chatAssistInk },
    source: { flexDirection: 'row', alignItems: 'center', gap: space.xs },
    sourceText: { ...type.caption, color: palette.slate, flexShrink: 1 },
    actions: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  }));

  const thread = useThreadId();
  const voted = useStore((s) => !!s.usefulVotes[`${thread}:${message.id}`]);
  const voteUseful = useStore((s) => s.voteUseful);
  const send = useStore((s) => s.send);
  const busy = useStore((s) => s.threads[thread].busy);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{message.title}</Text>
        {message.confidence ? <ConfidenceMeter level={message.confidence} /> : null}
      </View>
      <Text style={styles.body}>{message.text}</Text>
      {message.source ? (
        <View style={styles.source}>
          <BookOpen size={icon.sm} color={c.slate} strokeWidth={icon.strokeWidth} />
          <Text style={styles.sourceText}>{message.source}</Text>
        </View>
      ) : null}
      <View style={styles.actions}>
        <Pill
          size="sm"
          variant={voted ? 'blueOutline' : 'outline'}
          label={voted ? 'Helpful' : 'Helpful?'}
          icon={ThumbsUp}
          iconColor={voted ? c.blue : c.orange}
          onPress={() => voteUseful(thread, message.id)}
        />
        <Pill
          size="sm"
          variant="primary"
          label="Follow up"
          icon={ArrowRight}
          disabled={busy}
          onPress={() => void send(thread, 'Can you tell me more?')}
        />
      </View>
    </View>
  );
}
import { Check, CheckCheck } from 'lucide-react-native';
import { memo } from 'react';
import { Text, View } from 'react-native';

import { Avatar } from '@/components/ui';
import type { AssistantMessage, Message, SystemMessage, UserMessage } from '@/store/types';
import {
  icon,
  lightPalette,
  radius,
  size,
  space,
  type,
  useColors,
  useDarkMode,
  useThemedStyles,
} from '@/theme';

import { AnswerCard } from './AnswerCard';

function useMessageStyles() {
  return useThemedStyles((c) => ({
    bubble: {
      borderRadius: radius.bubble,
      paddingHorizontal: space.md + space.xxs,
      paddingVertical: space.sm,
    },
    user: {
      alignSelf: 'flex-end' as const,
      maxWidth: '85%',
      backgroundColor: c.chatUserFill,
    },
    assistant: {
      backgroundColor: c.chatAssistFill,
      borderWidth: size.hairline,
      borderColor: c.line,
      borderRadius: radius.bubble,
      alignSelf: 'flex-start' as const,
    },
    userText: { ...type.body, color: c.chatUserInk },
    assistText: { ...type.body, color: c.chatAssistInk },
    meta: {
      flexDirection: 'row' as const,
      alignItems: 'center',
      justifyContent: 'flex-end' as const,
      gap: space.xs,
      marginTop: space.xxs,
    },
    time: { ...type.time, color: c.slate },
    assistantRow: { flexDirection: 'row', alignItems: 'flex-end', gap: space.sm },
    assistantBody: { maxWidth: '92%', flexShrink: 1 },
    system: {
      alignSelf: 'center' as const,
      flexDirection: 'row' as const,
      alignItems: 'center',
      gap: space.xs + space.xxs,
      paddingHorizontal: space.md,
      paddingVertical: space.xs,
      borderRadius: radius.pill,
      backgroundColor: c.chatAssistFill,
      borderWidth: size.hairline,
      borderColor: c.line,
    },
    systemInk: { ...type.microRegular, color: c.chatAssistInk },
    systemSuccess: { backgroundColor: c.successBg, borderColor: c.successBg, paddingLeft: space.xs },
    checkDot: {
      width: size.checkDot,
      height: size.checkDot,
      borderRadius: size.checkDot / 2,
      backgroundColor: c.success,
      alignItems: 'center',
      justifyContent: 'center',
    },
  }));
}

function UserBubble({ message }: { message: UserMessage }) {
  const c = useColors();
  const styles = useMessageStyles();
  const Tick = message.approved ? CheckCheck : Check;
  return (
    <View style={[styles.bubble, styles.user]}>
      <Text style={styles.userText}>{message.text}</Text>
      <View style={styles.meta}>
        <Text style={styles.time}>{message.at}</Text>
        <Tick
          size={icon.sm}
          color={message.approved ? c.readReceipt : c.slate}
          strokeWidth={icon.strokeWidthInline}
          accessibilityLabel={message.approved ? 'Read' : 'Sent'}
        />
      </View>
    </View>
  );
}

function AssistantItem({ message }: { message: AssistantMessage }) {
  const styles = useMessageStyles();
  return (
    <View style={styles.assistantRow}>
      <Avatar size="sm" name="Assistant" accessibilityLabel="Assistant" />
      <View style={styles.assistantBody}>
        {message.title ? (
          <AnswerCard message={message} />
        ) : (
          <View style={[styles.bubble, styles.assistant]}>
            <Text style={styles.assistText}>{message.text}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

function SystemPill({ message }: { message: SystemMessage }) {
  const c = useColors();
  const styles = useMessageStyles();
  return (
    <View style={[styles.system, message.success && styles.systemSuccess]}>
      {message.success ? (
        <View style={styles.checkDot}>
          <Check size={icon.xs - 2} color={lightPalette.white} strokeWidth={icon.strokeWidthInline + 1} />
        </View>
      ) : null}
      <Text style={[styles.systemInk, message.success && { color: c.successText }]}>{message.text}</Text>
    </View>
  );
}

export const MessageItem = memo(function MessageItem({ message }: { message: Message }) {
  useDarkMode();
  switch (message.role) {
    case 'user':
      return <UserBubble message={message} />;
    case 'assistant':
      return <AssistantItem message={message} />;
    case 'system':
      return <SystemPill message={message} />;
  }
});
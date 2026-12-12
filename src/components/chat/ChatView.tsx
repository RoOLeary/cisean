import { useCallback, useRef, type ReactElement } from 'react';
import { FlatList, KeyboardAvoidingView, StyleSheet, type ListRenderItem } from 'react-native';
import Animated, { FadeInUp, LinearTransition } from 'react-native-reanimated';

import { selectHasUserMessage, useShallow, useStore } from '@/store';
import type { Message, ThreadId } from '@/store/types';
import { space, useDarkMode } from '@/theme';
import { Composer } from './Composer';
import { MessageItem } from './MessageItem';
import { ThreadContext } from './ThreadContext';
import { TypingIndicator } from './TypingIndicator';

const renderItem: ListRenderItem<Message> = ({ item }) => (
  <Animated.View entering={FadeInUp.springify()} layout={LinearTransition}>
    <MessageItem message={item} />
  </Animated.View>
);

type Props = {
  thread: ThreadId;
  /** Shown above the conversation until the first question is sent. */
  intro?: ReactElement;
  placeholder?: string;
  bottomInset?: boolean;
  autoFocus?: boolean;
};

export function ChatView({ thread, intro, placeholder, bottomInset, autoFocus }: Props) {
  const darkMode = useDarkMode();
  const { messages, busy, loadingLabel } = useStore(
    useShallow((s) => {
      const t = s.threads[thread];
      return { messages: t.messages, busy: t.busy, loadingLabel: t.loadingLabel };
    }),
  );
  const hasUserMessage = useStore(selectHasUserMessage(thread));
  const listRef = useRef<FlatList<Message>>(null);

  const scrollToEnd = useCallback(() => listRef.current?.scrollToEnd({ animated: true }), []);

  return (
    <ThreadContext value={thread}>
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <FlatList
          ref={listRef}
          style={styles.flex}
          data={messages}
          keyExtractor={(m) => m.id}
          renderItem={renderItem}
          extraData={darkMode}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          onContentSizeChange={scrollToEnd}
          ListHeaderComponent={!hasUserMessage ? intro : undefined}
          ListFooterComponent={busy ? <TypingIndicator label={loadingLabel} /> : undefined}
        />
        <Composer placeholder={placeholder} bottomInset={bottomInset} autoFocus={autoFocus} />
      </KeyboardAvoidingView>
    </ThreadContext>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  list: { padding: space.lg, gap: space.md },
});
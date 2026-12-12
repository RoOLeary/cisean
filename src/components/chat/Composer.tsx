import { Mic, Send, Sparkles } from 'lucide-react-native';
import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PressableScale } from '@/components/ui';
import { useShallow, useStore } from '@/store';
import { icon, lightPalette, radius, shadowCard, size, space, type, useColors, useThemedStyles } from '@/theme';

import { useThreadId } from './ThreadContext';

type Props = {
  placeholder?: string;
  /** Pad for the home indicator. Turn off when a tab bar already sits below. */
  bottomInset?: boolean;
  autoFocus?: boolean;
};

export function Composer({ placeholder = 'Ask your question', bottomInset = true, autoFocus }: Props) {
  const c = useColors();
  const styles = useThemedStyles((palette) => ({
    wrap: { paddingHorizontal: space.lg, paddingTop: space.sm, backgroundColor: palette.surface },
    field: {
      backgroundColor: palette.white,
      borderRadius: radius.field,
      borderWidth: size.hairline,
      borderColor: palette.line,
      minHeight: size.composerMinHeight,
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.sm,
      paddingLeft: space.lg,
      paddingRight: space.xs,
      paddingVertical: space.xs,
      shadowColor: palette.navy,
      shadowOpacity: shadowCard.shadowOpacity,
      shadowRadius: shadowCard.shadowRadius,
      shadowOffset: shadowCard.shadowOffset,
      elevation: shadowCard.elevation,
    },
    input: {
      ...type.body,
      color: palette.navy,
      flex: 1,
      maxHeight: size.composerMaxHeight,
      paddingVertical: space.sm,
    },
    mic: {
      width: size.iconButtonSm,
      height: size.iconButtonSm,
      borderRadius: radius.pill,
      backgroundColor: palette.blueLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    send: {
      width: size.touch,
      height: size.touch,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
    },
  }));

  const thread = useThreadId();
  const { draft, busy } = useStore(
    useShallow((s) => ({ draft: s.threads[thread].draft, busy: s.threads[thread].busy })),
  );
  const setDraft = useStore((s) => s.setDraft);
  const send = useStore((s) => s.send);
  const [micDown, setMicDown] = useState(false);
  const insets = useSafeAreaInsets();

  const canSend = draft.trim().length > 0 && !busy;
  const submit = () => {
    if (canSend) void send(thread, draft);
  };

  return (
    <View style={[styles.wrap, { paddingBottom: bottomInset ? Math.max(insets.bottom, space.md) : space.md }]}>
      <View style={styles.field}>
        <Sparkles size={icon.inline} color={c.slate} strokeWidth={icon.strokeWidth} />
        <TextInput
          value={draft}
          onChangeText={(text) => setDraft(thread, text)}
          placeholder={placeholder}
          autoFocus={autoFocus}
          placeholderTextColor={c.slate}
          style={styles.input}
          multiline
          returnKeyType="send"
          submitBehavior="submit"
          onSubmitEditing={submit}
          accessibilityLabel={placeholder}
        />
        <PressableScale
          scaleTo={0.9}
          pressedBg={c.orange}
          onPressIn={() => setMicDown(true)}
          onPressOut={() => setMicDown(false)}
          style={styles.mic}
          accessibilityLabel="Hold to dictate"
        >
          <Mic
            size={icon.inline}
            color={micDown ? lightPalette.white : c.blue}
            strokeWidth={icon.strokeWidthInline}
          />
        </PressableScale>
        <PressableScale
          onPress={submit}
          disabled={!canSend}
          accessibilityLabel="Send"
          accessibilityState={{ disabled: !canSend }}
          style={styles.send}
        >
          <Send size={icon.md} color={canSend ? c.blue : c.disabled} strokeWidth={icon.strokeWidth} />
        </PressableScale>
      </View>
    </View>
  );
}
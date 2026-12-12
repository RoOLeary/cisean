import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, Text, View } from 'react-native';

import { ThemedScreen } from '@/components/ui';
import { space, type, useThemedStyles } from '@/theme';

type Props = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function AuthShell({ title, subtitle, children, footer }: Props) {
  const styles = useThemedStyles((c) => ({
    flex: { flex: 1 },
    content: { paddingHorizontal: space.lg, paddingTop: space.xl, paddingBottom: space.xxl, gap: space.md },
    brand: { alignItems: 'center', gap: space.sm, marginBottom: space.sm },
    mark: {
      width: 28,
      height: 28,
      backgroundColor: c.blue,
    },
    wordmark: { ...type.overline, color: c.navy },
    wordmarkAccent: { color: c.blue },
    title: { ...type.greeting, color: c.navy, textAlign: 'center' as const },
    subtitle: { ...type.body, color: c.slate, textAlign: 'center' as const, marginBottom: space.sm },
    form: { gap: space.md },
    footer: { marginTop: space.lg, alignItems: 'center', gap: space.sm },
  }));

  return (
    <ThemedScreen edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brand}>
            <View style={styles.mark} />
            <Text style={styles.wordmark}>
              Cise<Text style={styles.wordmarkAccent}>án</Text>
            </Text>
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
          <View style={styles.form}>{children}</View>
          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedScreen>
  );
}
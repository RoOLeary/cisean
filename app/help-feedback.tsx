import { router } from 'expo-router';
import { Mail } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { AuthButton } from '@/components/auth/AuthButton';
import { AuthField } from '@/components/auth/AuthField';
import { FormTextArea } from '@/components/forms/FormTextArea';
import { Card, Pill, ScreenHeader, SectionLabel } from '@/components/ui';
import { useStore } from '@/store';
import { colors, space, type } from '@/theme';

const topics = [
  { id: 'order', label: 'Order issue' },
  { id: 'account', label: 'Account' },
  { id: 'bug', label: 'App bug' },
  { id: 'idea', label: 'Feature idea' },
  { id: 'other', label: 'Other' },
] as const;

type TopicId = (typeof topics)[number]['id'];

export default function HelpFeedbackScreen() {
  const session = useStore((s) => s.session);
  const insets = useSafeAreaInsets();
  const [topic, setTopic] = useState<TopicId>('other');
  const [email, setEmail] = useState(session?.email ?? '');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const submit = async () => {
    const body = message.trim();
    if (!body) {
      setError('Tell us what happened or what you need.');
      return;
    }
    if (body.length < 12) {
      setError('Add a bit more detail so we can help.');
      return;
    }
    setError(undefined);
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    Alert.alert('Thanks for your feedback', 'In production this would open a support ticket or email.', [
      { text: 'Done', onPress: () => router.back() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader eyebrow="Support" title="Help & feedback" />
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + space.xl }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Card style={styles.intro}>
            <Text style={styles.introTitle}>We read every message</Text>
            <Text style={styles.introBody}>
              This form is a stub — connect it to email, Zendesk, or your help desk API.
            </Text>
          </Card>

          <View>
            <SectionLabel>Topic</SectionLabel>
            <View style={styles.topics}>
              {topics.map((t) => (
                <Pill
                  key={t.id}
                  size="sm"
                  variant={topic === t.id ? 'blueOutline' : 'outline'}
                  label={t.label}
                  onPress={() => setTopic(t.id)}
                />
              ))}
            </View>
          </View>

          <View style={styles.form}>
            <FormTextArea
              label="Message"
              hint={`Topic: ${topics.find((t) => t.id === topic)?.label ?? 'Other'}`}
              placeholder="Describe your issue or share feedback…"
              value={message}
              onChangeText={setMessage}
              error={error}
            />
            <AuthField
              label="Contact email"
              icon={Mail}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoComplete="email"
            />
          </View>

          <AuthButton label="Send feedback" onPress={() => void submit()} loading={submitting} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  flex: { flex: 1 },
  content: { paddingHorizontal: space.lg, paddingTop: space.sm, gap: space.lg },
  intro: { padding: space.lg, gap: space.xs },
  introTitle: { ...type.bodySemibold, color: colors.navy },
  introBody: { ...type.body, color: colors.slate },
  topics: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  form: { gap: space.md },
});
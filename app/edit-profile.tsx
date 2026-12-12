import { router } from 'expo-router';
import { Briefcase, Mail, UserRound } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { AuthButton } from '@/components/auth/AuthButton';
import { AuthField } from '@/components/auth/AuthField';
import { Avatar, Card, Pill, ScreenHeader } from '@/components/ui';
import { useStore } from '@/store';
import { colors, space, type } from '@/theme';

export default function EditProfileScreen() {
  const session = useStore((s) => s.session);
  const updateProfile = useStore((s) => s.updateProfile);
  const busy = useStore((s) => s.authBusy);
  const insets = useSafeAreaInsets();

  const [name, setName] = useState(session?.name ?? '');
  const [role, setRole] = useState(session?.role ?? '');
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    if (!session) router.replace('/(auth)/login');
  }, [session]);

  const save = async () => {
    setError(undefined);
    const res = await updateProfile({ name, role });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    Alert.alert('Profile saved', 'Changes are stored locally in this demo.', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  if (!session) return null;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader eyebrow="Account" title="Edit profile" />
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + space.xl }]}
          keyboardShouldPersistTaps="handled"
        >
          <Card style={styles.identity}>
            <Avatar size="lg" name={name || session.name} />
            <Text style={styles.identityName}>{name || session.name}</Text>
            <Pill
              size="sm"
              variant="outline"
              label="Change photo"
              onPress={() => Alert.alert('Change photo', 'Wire image upload when you connect storage.')}
            />
          </Card>

          <View style={styles.form}>
            <AuthField
              label="Display name"
              icon={UserRound}
              value={name}
              onChangeText={setName}
              autoComplete="name"
              autoCapitalize="words"
              error={error && !name.trim() ? error : undefined}
            />
            <AuthField
              label="Email"
              icon={Mail}
              value={session.email}
              editable={false}
              style={styles.readOnly}
            />
            <Text style={styles.readOnlyNote}>Email changes go through your auth provider.</Text>
            <AuthField
              label="Role / title"
              icon={Briefcase}
              value={role}
              onChangeText={setRole}
              autoCapitalize="words"
              placeholder="Member"
            />
          </View>

          <AuthButton label="Save changes" onPress={() => void save()} loading={busy} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  flex: { flex: 1 },
  content: { paddingHorizontal: space.lg, paddingTop: space.sm, gap: space.lg },
  identity: { alignItems: 'center', padding: space.lg, gap: space.sm },
  identityName: { ...type.bodySemibold, color: colors.navy },
  form: { gap: space.md },
  readOnly: { color: colors.slate },
  readOnlyNote: { ...type.caption, color: colors.slate, marginTop: -space.sm },
});
import { Link, router } from 'expo-router';
import { Mail } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, StyleSheet } from 'react-native';

import { AuthButton } from '@/components/auth/AuthButton';
import { AuthField } from '@/components/auth/AuthField';
import { AuthShell } from '@/components/auth/AuthShell';
import { useStore } from '@/store';
import { colors, type } from '@/theme';

export default function ForgotPasswordScreen() {
  const requestPasswordReset = useStore((s) => s.requestPasswordReset);
  const busy = useStore((s) => s.authBusy);
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();

  const submit = async () => {
    setError(undefined);
    const res = await requestPasswordReset(email);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    Alert.alert('Check your inbox', 'In a real app this would send a reset link.', [
      { text: 'Back to sign in', onPress: () => router.replace('/(auth)/login') },
    ]);
  };

  return (
    <AuthShell
      title="Reset password"
      subtitle="We’ll email a reset link when you connect a real auth backend."
      footer={
        <Link href="/(auth)/login" style={styles.link}>
          Back to sign in
        </Link>
      }
    >
      <AuthField
        label="Email"
        icon={Mail}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        error={error}
      />
      <AuthButton label="Send reset link" onPress={() => void submit()} loading={busy} />
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  link: { ...type.textButton, color: colors.blue },
});
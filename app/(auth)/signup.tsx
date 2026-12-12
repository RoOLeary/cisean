import { Link, router } from 'expo-router';
import { Lock, Mail, UserRound } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { AuthButton } from '@/components/auth/AuthButton';
import { AuthField } from '@/components/auth/AuthField';
import { AuthShell } from '@/components/auth/AuthShell';
import { useStore } from '@/store';
import { colors, type } from '@/theme';

export default function SignUpScreen() {
  const signUp = useStore((s) => s.signUp);
  const busy = useStore((s) => s.authBusy);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | undefined>();

  const submit = async () => {
    setError(undefined);
    const res = await signUp(name, email, password);
    if (res.ok) router.replace('/(tabs)/(store)');
    else setError(res.error);
  };

  return (
    <AuthShell
      title="Create account"
      subtitle="Registers a local demo session — swap the auth slice for your provider."
      footer={
        <Text style={styles.footerText}>
          Already have an account? <Link href="/(auth)/login" style={styles.link}>Sign in</Link>
        </Text>
      }
    >
      <AuthField label="Name" icon={UserRound} value={name} onChangeText={setName} autoComplete="name" />
      <AuthField
        label="Email"
        icon={Mail}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoComplete="email"
      />
      <AuthField
        label="Password"
        icon={Lock}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoComplete="new-password"
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <AuthButton label="Create account" onPress={() => void submit()} loading={busy} />
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  footerText: { ...type.body, color: colors.slate },
  link: { ...type.textButton, color: colors.blue },
  error: { ...type.caption, color: colors.orangeDark },
});
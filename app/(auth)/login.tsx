import { Link, router } from 'expo-router';
import { Lock, Mail } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { AuthButton } from '@/components/auth/AuthButton';
import { AuthField } from '@/components/auth/AuthField';
import { AuthShell } from '@/components/auth/AuthShell';
import { useStore } from '@/store';
import { colors, type } from '@/theme';

export default function LoginScreen() {
  const signIn = useStore((s) => s.signIn);
  const busy = useStore((s) => s.authBusy);
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState<string | undefined>();

  const submit = async () => {
    setError(undefined);
    const res = await signIn(email, password);
    if (res.ok) router.replace('/(tabs)/(store)');
    else setError(res.error);
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Demo auth — any email with a 6+ character password signs you in."
      footer={
        <>
          <Text style={styles.footerText}>
            New here? <Link href="/(auth)/signup" style={styles.link}>Create an account</Link>
          </Text>
          <Link href="/(auth)/forgot-password" style={styles.link}>
            Forgot password?
          </Link>
        </>
      }
    >
      <AuthField
        label="Email"
        icon={Mail}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoComplete="email"
        error={error && !email ? error : undefined}
      />
      <AuthField
        label="Password"
        icon={Lock}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoComplete="password"
        error={error && email ? error : undefined}
      />
      <AuthButton label="Sign in" onPress={() => void submit()} loading={busy} />
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  footerText: { ...type.body, color: colors.slate },
  link: { ...type.textButton, color: colors.blue },
});
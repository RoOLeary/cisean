import { router } from 'expo-router';
import { CircleHelp, LogOut, MessageSquareText, Package, Settings, UserRoundPen, type LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';

import { ActionRow } from '@/components/settings/SettingRows';
import { Avatar, Card, ScreenHeader, SectionLabel, Stagger, ThemedScreen } from '@/components/ui';
import { orders } from '@/data/orders';
import { useStore } from '@/store';
import { space, type, useThemedStyles } from '@/theme';

type Option = { icon: LucideIcon; title: string; subtitle?: string; onPress: () => void };

const shopping: Option[] = [
  { icon: Package, title: 'Orders', subtitle: `${orders.length} recent orders`, onPress: () => router.push('/orders') },
  {
    icon: MessageSquareText,
    title: 'Support chat',
    subtitle: 'Orders, delivery, returns',
    onPress: () => router.push('/chat/support'),
  },
];

const account: Option[] = [
  { icon: UserRoundPen, title: 'Edit profile', onPress: () => router.push('/edit-profile') },
  { icon: Settings, title: 'Settings', onPress: () => router.push('/settings') },
  { icon: CircleHelp, title: 'Help & feedback', onPress: () => router.push('/help-feedback') },
];

function useProfileStyles() {
  return useThemedStyles((c) => ({
    content: { paddingHorizontal: space.lg, paddingTop: space.sm, paddingBottom: space.xl, gap: space.lg },
    identity: { padding: space.lg, gap: space.md },
    identityRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
    name: { ...type.heroTitle, color: c.navy },
    meta: { ...type.caption, color: c.slate, marginTop: space.xxs },
    listCard: { overflow: 'hidden' as const },
    footnote: { ...type.caption, color: c.slate, textAlign: 'center' as const, marginTop: space.md },
  }));
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  const styles = useProfileStyles();
  return (
    <View>
      <SectionLabel>{label}</SectionLabel>
      <Card style={styles.listCard}>{children}</Card>
    </View>
  );
}

export default function ProfileScreen() {
  const styles = useProfileStyles();
  const user = useStore((s) => s.session);
  const cartCount = useStore((s) => s.cartCount);
  const signOut = useStore((s) => s.signOut);
  const memberSince = user?.memberSince;

  const confirmSignOut = () =>
    Alert.alert('Sign out?', 'You will return to the login screen.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign out',
        style: 'destructive',
        onPress: () => {
          signOut();
          router.replace('/(auth)/login');
        },
      },
    ]);

  if (!user) return null;

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Account" title="Profile" onBack={false} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Stagger index={0}>
          <Card style={styles.identity}>
            <View style={styles.identityRow}>
              <Avatar size="lg" name={user.name} />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{user.name}</Text>
                <Text style={styles.meta}>
                  {user.role} · {user.email}
                </Text>
                <Text style={styles.meta}>{cartCount} items in bag</Text>
              </View>
            </View>
          </Card>
        </Stagger>
        <Stagger index={1}>
          <Section label="Shopping">
            {shopping.map((o, i) => (
              <ActionRow key={o.title} {...o} chevron divider={i > 0} />
            ))}
          </Section>
        </Stagger>
        <Stagger index={2}>
          <Section label="Account">
            {account.map((o, i) => (
              <ActionRow key={o.title} {...o} chevron divider={i > 0} />
            ))}
          </Section>
        </Stagger>
        <Stagger index={3}>
          <Card style={styles.listCard}>
            <ActionRow icon={LogOut} title="Sign out" destructive divider={false} onPress={confirmSignOut} />
          </Card>
          <Text style={styles.footnote}>Member since {memberSince ?? '—'}</Text>
        </Stagger>
      </ScrollView>
    </ThemedScreen>
  );
}

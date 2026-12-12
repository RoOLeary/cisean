import Constants from 'expo-constants';
import { BellRing, Info, MessagesSquare, Moon, VibrateOff, type LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActionRow, InfoRow, ToggleRow } from '@/components/settings/SettingRows';
import { Card, ScreenHeader, SectionLabel, Stagger, ThemedScreen } from '@/components/ui';
import { useShallow, useStore } from '@/store';
import type { BooleanPref } from '@/store/types';
import { space, useThemedStyles } from '@/theme';

type ToggleSpec = { key: BooleanPref; icon: LucideIcon; title: string; subtitle: string };

const notificationToggles: ToggleSpec[] = [
  { key: 'notifyAnswers', icon: BellRing, title: 'Support replies', subtitle: 'When support responds in chat' },
  { key: 'notifyPromos', icon: MessagesSquare, title: 'Promos', subtitle: 'Sales and drop announcements' },
];

const appearanceToggles: ToggleSpec[] = [
  { key: 'darkMode', icon: Moon, title: 'Dark mode', subtitle: 'Use a dark surface and text palette' },
  {
    key: 'reduceMotion',
    icon: VibrateOff,
    title: 'Reduce motion',
    subtitle: 'Minimize transitions and carousel auto-advance',
  },
];

function useSettingsStyles() {
  return useThemedStyles(() => ({
    content: { paddingHorizontal: space.lg, paddingTop: space.sm, gap: space.lg },
    card: { overflow: 'hidden' as const },
  }));
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  const styles = useSettingsStyles();
  return (
    <View>
      <SectionLabel>{label}</SectionLabel>
      <Card style={styles.card}>{children}</Card>
    </View>
  );
}

function Toggles({ specs }: { specs: ToggleSpec[] }) {
  const values = useStore(useShallow((s) => specs.map((t) => s[t.key])));
  const setPref = useStore((s) => s.setPref);
  return specs.map(({ key, ...row }, i) => (
    <ToggleRow key={key} {...row} divider={i > 0} value={values[i] ?? false} onValueChange={(v) => setPref(key, v)} />
  ));
}

export default function SettingsScreen() {
  const reset = useStore((s) => s.reset);
  const insets = useSafeAreaInsets();
  const styles = useSettingsStyles();

  const confirmClearChats = () =>
    Alert.alert('Clear conversations?', 'This removes support and help chats from this device.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: () => {
          reset('support');
          reset('knowledge');
        },
      },
    ]);

  const version = Constants.expoConfig?.version ?? '1.0.0';

  const sections = [
    <Section key="appearance" label="Appearance & accessibility">
      <Toggles specs={appearanceToggles} />
    </Section>,
    <Section key="notifications" label="Notifications">
      <Toggles specs={notificationToggles} />
    </Section>,
    <Section key="data" label="Data">
      <ActionRow
        icon={MessagesSquare}
        title="Clear local chats"
        subtitle="Support and help threads"
        onPress={confirmClearChats}
        chevron
        divider={false}
      />
    </Section>,
    <Section key="about" label="About">
      <InfoRow icon={Info} title="Build" subtitle="ciseán" value={version} divider={false} />
    </Section>,
  ];

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Preferences" title="Settings" />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + space.xl }]}
        showsVerticalScrollIndicator={false}
      >
        {sections.map((section, i) => (
          <Stagger key={i} index={i}>
            {section}
          </Stagger>
        ))}
      </ScrollView>
    </ThemedScreen>
  );
}
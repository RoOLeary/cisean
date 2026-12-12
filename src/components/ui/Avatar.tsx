import { Text, View } from 'react-native';

import { avatarSize, font, type, useThemedStyles } from '@/theme';

type Props = {
  size?: keyof typeof avatarSize;
  name?: string;
  accessibilityLabel?: string;
};

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0]}${parts[1]![0]}`.toUpperCase();
}

export function Avatar({ size: s = 'md', name = 'Member', accessibilityLabel }: Props) {
  const d = avatarSize[s];
  const label = accessibilityLabel ?? name;
  const styles = useThemedStyles((c) => ({
    wrap: {
      borderWidth: 2,
      borderColor: c.surface,
      backgroundColor: c.blueLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: { ...type.micro, fontFamily: font.semibold, color: c.blue },
  }));

  return (
    <View accessibilityLabel={label} style={[styles.wrap, { width: d, height: d, borderRadius: d / 2 }]}>
      <Text style={[styles.text, { fontSize: d * 0.36 }]}>{initials(name)}</Text>
    </View>
  );
}
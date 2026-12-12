import type { TextStyle, ViewStyle } from 'react-native';

import { colors } from './appearance';

/** BLP identity — red accent, black ink, high contrast. */
export const brand = {
  ink: '#000000',
  inkSoft: '#262626',
  muted: '#525252',
  mutedLight: '#a3a3a3',
  surface: '#ffffff',
  line: '#e5e5e5',
  white: '#ffffff',
  accent: '#dc2626',
  accentDark: '#b91c1c',
  accentLight: '#fef2f2',
} as const;

export const radius = { pill: 999, card: 20, field: 14, input: 12, bubble: 16, bar: 2, bracket: 12 } as const;

export const space = { xxs: 2, xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 28 } as const;

export const font = {
  regular: 'Outfit_400Regular',
  medium: 'Outfit_500Medium',
  semibold: 'Outfit_600SemiBold',
  bold: 'Outfit_700Bold',
} as const;

export const type = {
  greeting: { fontSize: 22, fontFamily: font.bold, lineHeight: 26 },
  heroTitle: { fontSize: 20, fontFamily: font.semibold },
  headerTitle: { fontSize: 16, fontFamily: font.semibold, lineHeight: 20 },
  body: { fontSize: 15, fontFamily: font.regular, lineHeight: 21 },
  bodyMedium: { fontSize: 15, fontFamily: font.medium },
  bodySemibold: { fontSize: 15, fontFamily: font.semibold },
  textButton: { fontSize: 14, fontFamily: font.medium },
  pill: { fontSize: 14, fontFamily: font.semibold },
  pillSm: { fontSize: 13, fontFamily: font.semibold },
  title: { fontSize: 14, fontFamily: font.semibold },
  label: { fontSize: 13, fontFamily: font.regular },
  score: { fontSize: 13, fontFamily: font.bold },
  caption: { fontSize: 12, fontFamily: font.regular },
  captionMedium: { fontSize: 12, fontFamily: font.medium },
  micro: { fontSize: 11, fontFamily: font.semibold },
  microRegular: { fontSize: 11, fontFamily: font.regular },
  time: { fontSize: 10, fontFamily: font.regular },
  overline: { fontSize: 10, fontFamily: font.bold, letterSpacing: 1.4, textTransform: 'uppercase' },
} as const satisfies Record<string, TextStyle>;

export const icon = {
  strokeWidth: 1.75,
  strokeWidthInline: 2,
  xs: 12,
  sm: 14,
  inline: 18,
  md: 20,
  lg: 28,
} as const;

export const size = {
  touch: 44,
  iconButton: 44,
  iconButtonSm: 40,
  pillHeight: 44,
  pillHeightSm: 36,
  fieldMinHeight: 48,
  composerMinHeight: 56,
  composerMaxHeight: 120,
  heroIcon: 80,
  emptyIcon: 64,
  navPillWidth: 56,
  navPillHeight: 32,
  ring: 52,
  ringStroke: 4,
  meterBarWidth: 12,
  meterBarHeight: 4,
  toggleWidth: 48,
  toggleHeight: 28,
  toggleKnob: 24,
  dot: 6,
  checkDot: 16,
  hairline: 1,
  avatarRing: 2,
} as const;

export const avatarSize = { sm: 32, md: 40, lg: 44 } as const;

export const card = {
  backgroundColor: colors.white,
  borderRadius: radius.card,
  borderWidth: size.hairline,
  borderColor: colors.line,
} as const satisfies ViewStyle;

export const shadowCard = {
  shadowColor: colors.navy,
  shadowOpacity: 0.06,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 3 },
  elevation: 2,
} as const satisfies ViewStyle;

export const motion = {
  pressSpring: { damping: 30, stiffness: 400 },
  enterMs: 320,
  navSpring: { damping: 20, stiffness: 220, mass: 0.8 },
  toggleMs: 180,
  breatheMs: 1200,
  dotMs: 550,
  dotStagger: 160,
  ringMs: 900,
  replyDelayMs: 1200,
  slowAfterMs: 2000,
  stagger: 50,
  carouselMs: 4200,
} as const;
import { useLayoutEffect, useMemo } from 'react';
import type { ImageStyle, TextStyle, ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native';

import { useStore } from '@/store';

type ThemedStyle = ViewStyle | TextStyle | ImageStyle;
type ThemedNamedStyles = Record<string, ThemedStyle>;

export type ColorPalette = {
  blue: string;
  blueDark: string;
  blueLight: string;
  blueRing: string;
  blueRingSoft: string;
  tint: string;
  navy: string;
  slate: string;
  orange: string;
  orangeDark: string;
  orangeHero: string;
  orangeLight: string;
  bubbleOut: string;
  /** Outgoing (user) chat bubble — fill + readable ink (not the inverted `white` / `navy` tokens). */
  chatUserFill: string;
  chatUserInk: string;
  /** Incoming (assistant) chat bubble / answer card. */
  chatAssistFill: string;
  chatAssistInk: string;
  surface: string;
  line: string;
  white: string;
  success: string;
  successBg: string;
  successText: string;
  warnBg: string;
  warnText: string;
  amber: string;
  meterIdle: string;
  disabled: string;
  readReceipt: string;
  overlay: string;
  whiteA20: string;
  whiteA80: string;
  whiteA85: string;
  inverse: string;
  transparent: string;
};

export const lightPalette: ColorPalette = {
  blue: '#dc2626',
  blueDark: '#b91c1c',
  blueLight: '#fef2f2',
  blueRing: 'rgba(220, 38, 38, 0.45)',
  blueRingSoft: 'rgba(220, 38, 38, 0.2)',
  tint: '#fafafa',
  navy: '#000000',
  slate: '#525252',
  orange: '#dc2626',
  orangeDark: '#b91c1c',
  orangeHero: '#000000',
  orangeLight: '#fef2f2',
  bubbleOut: '#f5f5f5',
  chatUserFill: '#e5e5e5',
  chatUserInk: '#000000',
  chatAssistFill: '#ffffff',
  chatAssistInk: '#000000',
  surface: '#ffffff',
  line: '#e5e5e5',
  white: '#ffffff',
  success: '#10b981',
  successBg: '#ecfdf5',
  successText: '#047857',
  warnBg: '#fef3c7',
  warnText: '#78350f',
  amber: '#fbbf24',
  meterIdle: '#e5e5e5',
  disabled: '#a3a3a3',
  readReceipt: '#dc2626',
  overlay: 'rgba(0, 0, 0, 0.65)',
  whiteA20: 'rgba(255, 255, 255, 0.2)',
  whiteA80: 'rgba(255, 255, 255, 0.8)',
  whiteA85: 'rgba(255, 255, 255, 0.85)',
  inverse: '#ffffff',
  transparent: 'transparent',
};

export const darkPalette: ColorPalette = {
  blue: '#ef4444',
  blueDark: '#dc2626',
  blueLight: '#450a0a',
  blueRing: 'rgba(239, 68, 68, 0.45)',
  blueRingSoft: 'rgba(239, 68, 68, 0.22)',
  tint: '#171717',
  navy: '#fafafa',
  slate: '#a3a3a3',
  orange: '#ef4444',
  orangeDark: '#dc2626',
  orangeHero: '#fafafa',
  orangeLight: '#450a0a',
  bubbleOut: '#262626',
  chatUserFill: '#262626',
  chatUserInk: '#fafafa',
  chatAssistFill: '#171717',
  chatAssistInk: '#fafafa',
  surface: '#000000',
  line: '#262626',
  white: '#0a0a0a',
  success: '#34d399',
  successBg: '#064e3b',
  successText: '#a7f3d0',
  warnBg: '#78350f',
  warnText: '#fef3c7',
  amber: '#fbbf24',
  meterIdle: '#404040',
  disabled: '#737373',
  readReceipt: '#ef4444',
  overlay: 'rgba(0, 0, 0, 0.72)',
  whiteA20: 'rgba(255, 255, 255, 0.12)',
  whiteA80: 'rgba(255, 255, 255, 0.88)',
  whiteA85: 'rgba(255, 255, 255, 0.9)',
  inverse: '#09090b',
  transparent: 'transparent',
};

/** Mutable token object — updated when appearance prefs change. */
export const colors: ColorPalette = { ...lightPalette };

export function applyAppearance(darkMode: boolean) {
  Object.assign(colors, darkMode ? darkPalette : lightPalette);
}

/** Sync zustand appearance prefs into runtime color tokens. */
export function AppearanceSync() {
  const darkMode = useStore((s) => s.darkMode);
  applyAppearance(darkMode);
  useLayoutEffect(() => {
    applyAppearance(darkMode);
  }, [darkMode]);
  return null;
}

export function useDarkMode() {
  return useStore((s) => s.darkMode);
}

/** Prefer this over the mutable `colors` export when styling — updates when dark mode toggles. */
export function useColors(): ColorPalette {
  const darkMode = useDarkMode();
  return darkMode ? darkPalette : lightPalette;
}

export function useThemedStyles<T extends ThemedNamedStyles>(factory: (c: ColorPalette) => T): T {
  const darkMode = useDarkMode();
  return useMemo(() => StyleSheet.create(factory(darkMode ? darkPalette : lightPalette)), [darkMode]);
}

export function useReduceMotion() {
  return useStore((s) => s.reduceMotion);
}
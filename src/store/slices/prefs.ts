import type { BooleanPref, PrefsSlice, SliceCreator } from '../types';

export const createPrefsSlice: SliceCreator<PrefsSlice> = (set) => ({
  notifyAnswers: true,
  notifyPromos: false,
  darkMode: false,
  reduceMotion: false,
  setPref: (key: BooleanPref, value: boolean) => set({ [key]: value }, undefined, `prefs/${key}`),
});
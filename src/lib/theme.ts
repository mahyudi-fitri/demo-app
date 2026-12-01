import { DarkTheme, DefaultTheme, type Theme } from 'expo-router';

import palette from './palette.json';

export type ColorScheme = 'light' | 'dark';
export type Palette = (typeof palette)['light'];

export { palette };

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: palette.light.primary,
      background: palette.light.background,
      card: palette.light.card,
      text: palette.light.text,
      border: palette.light.border,
    },
  },
  dark: {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: palette.dark.primary,
      background: palette.dark.background,
      card: palette.dark.card,
      text: palette.dark.text,
      border: palette.dark.border,
    },
  },
};

import { colorScheme as nativewindColorScheme } from 'nativewind';
import { useLayoutEffect } from 'react';
import { Platform, useColorScheme } from 'react-native';

import { useThemeStore } from '@/store/theme-store';

import { palette, type ColorScheme } from './theme';

/** Resolves the user's theme preference against the system setting. */
export function useAppTheme() {
  const preference = useThemeStore((state) => state.preference);
  const systemScheme = useColorScheme();
  const scheme: ColorScheme =
    preference === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : preference;

  return { preference, scheme, colors: palette[scheme] };
}

/** Pushes the resolved theme into NativeWind. Call once, from the root layout. */
export function useApplyTheme() {
  const theme = useAppTheme();
  const { preference, scheme } = theme;

  useLayoutEffect(() => {
    if (Platform.OS === 'web') {
      // NativeWind's web runtime has no "system" class mode, so apply the resolved scheme.
      if (typeof window !== 'undefined') nativewindColorScheme.set(scheme);
    } else {
      // On native this overrides Appearance, so useColorScheme() follows the preference.
      nativewindColorScheme.set(preference);
    }
  }, [preference, scheme]);

  return theme;
}

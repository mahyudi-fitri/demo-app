import * as Application from 'expo-application';
import Constants from 'expo-constants';
import { View } from 'react-native';

import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { SegmentedControl, type SegmentedOption } from '@/components/segmented-control';
import { ThemedText } from '@/components/themed-text';
import { UpdateStatus } from '@/components/update-status';
import { DEVELOPER_NAME } from '@/lib/constants';
import { useThemeStore, type ThemePreference } from '@/store/theme-store';

const THEME_OPTIONS: SegmentedOption<ThemePreference>[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

const version = Application.nativeApplicationVersion ?? Constants.expoConfig?.version ?? 'unknown';
const build = Application.nativeBuildVersion;

export default function SettingsScreen() {
  const preference = useThemeStore((state) => state.preference);
  const setPreference = useThemeStore((state) => state.setPreference);

  return (
    <Screen>
      <ThemedText variant="title">Settings</ThemedText>

      <Card title="Appearance" icon="contrast-outline">
        <ThemedText variant="caption">Choose a theme or follow your device setting.</ThemedText>
        <SegmentedControl
          accessibilityLabel="Theme"
          options={THEME_OPTIONS}
          value={preference}
          onChange={setPreference}
        />
      </Card>

      <Card title="About" icon="information-circle-outline">
        <View
          accessible
          accessibilityLabel={`App version ${version}${build ? `, build ${build}` : ''}`}
          className="flex-row items-center justify-between">
          <ThemedText>Version</ThemedText>
          <ThemedText variant="caption">
            {version}
            {build ? ` (${build})` : ''}
          </ThemedText>
        </View>
        <View
          accessible
          accessibilityLabel={`Developed by ${DEVELOPER_NAME}`}
          className="flex-row items-center justify-between border-t border-border pt-2 dark:border-border-dark">
          <ThemedText>Developed by</ThemedText>
          <ThemedText variant="caption">{DEVELOPER_NAME}</ThemedText>
        </View>
        <UpdateStatus />
      </Card>
    </Screen>
  );
}

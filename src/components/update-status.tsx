import * as Updates from 'expo-updates';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from './button';
import { ThemedText } from './themed-text';

const updatesSupported = Updates.isEnabled && !__DEV__;

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View
      accessible
      accessibilityLabel={`${label} ${value}`}
      className="flex-row items-center justify-between gap-4">
      <ThemedText>{label}</ThemedText>
      <ThemedText variant="caption" className="flex-shrink text-right">
        {value}
      </ThemedText>
    </View>
  );
}

export function UpdateStatus() {
  const {
    currentlyRunning,
    isUpdateAvailable,
    isUpdatePending,
    isChecking,
    isDownloading,
    isRestarting,
    checkError,
    downloadError,
  } = Updates.useUpdates();
  const [hasChecked, setHasChecked] = useState(false);

  const running = currentlyRunning.isEmbeddedLaunch
    ? 'Built-in'
    : `Update ${currentlyRunning.updateId?.slice(0, 8) ?? ''}${
        currentlyRunning.createdAt ? ` (${currentlyRunning.createdAt.toLocaleDateString()})` : ''
      }`;

  if (!updatesSupported) {
    return (
      <View className="gap-2 border-t border-border pt-2 dark:border-border-dark">
        <ThemedText>Updates</ThemedText>
        <ThemedText variant="caption">
          Over-the-air updates are only available in preview and production builds.
        </ThemedText>
      </View>
    );
  }

  const busy = isChecking || isDownloading || isRestarting;
  const error = checkError ?? downloadError;

  let label = 'Check for updates';
  let icon: 'refresh' | 'cloud-download-outline' | 'reload' = 'refresh';
  let onPress = async () => {
    try {
      await Updates.checkForUpdateAsync();
    } finally {
      setHasChecked(true);
    }
  };

  if (isUpdatePending) {
    label = 'Restart to apply update';
    icon = 'reload';
    onPress = () => Updates.reloadAsync();
  } else if (isUpdateAvailable) {
    label = 'Download and restart';
    icon = 'cloud-download-outline';
    onPress = async () => {
      const result = await Updates.fetchUpdateAsync();
      if (result.isNew) await Updates.reloadAsync();
    };
  }

  if (isChecking) label = 'Checking…';
  if (isDownloading) label = 'Downloading…';
  if (isRestarting) label = 'Restarting…';

  let message: string | null = null;
  if (error) message = `Update failed: ${error.message}`;
  else if (isUpdatePending) message = 'An update has been downloaded.';
  else if (isUpdateAvailable) message = 'A new update is available.';
  else if (hasChecked && !isChecking) message = 'You’re on the latest version.';

  return (
    <View className="gap-3 border-t border-border pt-2 dark:border-border-dark">
      <Row label="Running" value={running} />
      {Updates.channel ? <Row label="Channel" value={Updates.channel} /> : null}
      {message ? (
        <ThemedText variant="caption" accessibilityLiveRegion="polite" aria-live="polite">
          {message}
        </ThemedText>
      ) : null}
      <Button
        label={label}
        icon={icon}
        variant="secondary"
        disabled={busy}
        onPress={() => {
          onPress().catch(() => {});
        }}
      />
    </View>
  );
}

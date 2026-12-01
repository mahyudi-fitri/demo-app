import type Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';

export const APP_NAME = 'MBSB - Demo App v2';
export const DEVELOPER_NAME = 'Digital Engineering';

export type SampleCard = {
  id: string;
  title: string;
  description: string;
  icon: ComponentProps<typeof Ionicons>['name'];
};

export const SAMPLE_CARDS: SampleCard[] = [
  {
    id: 'routing',
    title: 'File-based routing',
    description: 'Screens live in src/app and are wired up automatically by Expo Router.',
    icon: 'git-network-outline',
  },
  {
    id: 'styling',
    title: 'Tailwind styling',
    description: 'NativeWind brings utility classes and light/dark variants to React Native.',
    icon: 'color-palette-outline',
  },
  {
    id: 'state',
    title: 'Persisted state',
    description: 'Zustand stores are saved to MMKV, so your settings survive app restarts.',
    icon: 'save-outline',
  },
];

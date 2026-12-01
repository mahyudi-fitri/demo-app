import type { ReactNode } from 'react';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export type ScreenProps = {
  children: ReactNode;
};

export function Screen({ children }: ScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      className="flex-1 bg-background dark:bg-background-dark"
      contentContainerClassName="w-full max-w-2xl gap-4 self-center pb-8"
      contentContainerStyle={{
        paddingTop: insets.top + 20,
        paddingLeft: insets.left + 20,
        paddingRight: insets.right + 20,
      }}>
      {children}
    </ScrollView>
  );
}

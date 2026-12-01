import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps, ReactNode } from 'react';
import { View } from 'react-native';

import { useAppTheme } from '@/lib/use-app-theme';

import { ThemedText } from './themed-text';

export type CardProps = {
  title?: string;
  description?: string;
  icon?: ComponentProps<typeof Ionicons>['name'];
  children?: ReactNode;
  className?: string;
};

export function Card({ title, description, icon, children, className = '' }: CardProps) {
  const { colors } = useAppTheme();
  const groupLabel =
    !children && title ? [title, description].filter(Boolean).join('. ') : undefined;

  return (
    <View
      accessible={!children}
      accessibilityLabel={groupLabel}
      className={`gap-2 rounded-2xl border border-border bg-card p-4 dark:border-border-dark dark:bg-card-dark ${className}`}>
      {title ? (
        <View className="flex-row items-center gap-2">
          {icon ? (
            <Ionicons
              name={icon}
              size={22}
              color={colors.primary}
              accessibilityElementsHidden
              importantForAccessibility="no"
            />
          ) : null}
          <ThemedText variant="subtitle" className="flex-1">
            {title}
          </ThemedText>
        </View>
      ) : null}
      {description ? <ThemedText variant="caption">{description}</ThemedText> : null}
      {children}
    </View>
  );
}

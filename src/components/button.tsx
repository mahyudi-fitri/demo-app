import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Pressable, Text, type PressableProps } from 'react-native';

import { useAppTheme } from '@/lib/use-app-theme';

type Variant = 'primary' | 'secondary';

export type ButtonProps = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: Variant;
  icon?: ComponentProps<typeof Ionicons>['name'];
  className?: string;
};

const containerClasses: Record<Variant, string> = {
  primary: 'bg-primary dark:bg-primary-dark',
  secondary: 'border border-border bg-card dark:border-border-dark dark:bg-card-dark',
};

const labelClasses: Record<Variant, string> = {
  primary: 'text-onPrimary dark:text-onPrimary-dark',
  secondary: 'text-text dark:text-text-dark',
};

export function Button({
  label,
  variant = 'primary',
  icon,
  disabled,
  className = '',
  accessibilityLabel,
  ...props
}: ButtonProps) {
  const { colors } = useAppTheme();
  const iconColor = variant === 'primary' ? colors.onPrimary : colors.text;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      hitSlop={4}
      className={`min-h-11 flex-row items-center justify-center gap-2 rounded-xl px-4 py-3 active:opacity-80 ${containerClasses[variant]} ${disabled ? 'opacity-50' : ''} ${className}`}
      {...props}>
      {icon ? (
        <Ionicons
          name={icon}
          size={20}
          color={iconColor}
          accessibilityElementsHidden
          importantForAccessibility="no"
        />
      ) : null}
      <Text
        maxFontSizeMultiplier={1.6}
        className={`text-base font-semibold ${labelClasses[variant]}`}>
        {label}
      </Text>
    </Pressable>
  );
}

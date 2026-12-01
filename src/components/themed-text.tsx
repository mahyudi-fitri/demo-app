import { Text, type TextProps } from 'react-native';

type Variant = 'title' | 'subtitle' | 'body' | 'caption';

const variantClasses: Record<Variant, string> = {
  title: 'text-3xl font-bold text-text dark:text-text-dark',
  subtitle: 'text-lg font-semibold text-text dark:text-text-dark',
  body: 'text-base text-text dark:text-text-dark',
  caption: 'text-sm text-muted dark:text-muted-dark',
};

export type ThemedTextProps = TextProps & {
  variant?: Variant;
  className?: string;
};

export function ThemedText({ variant = 'body', className = '', ...props }: ThemedTextProps) {
  return (
    <Text
      accessibilityRole={variant === 'title' || variant === 'subtitle' ? 'header' : undefined}
      maxFontSizeMultiplier={2}
      className={`${variantClasses[variant]} ${className}`}
      {...props}
    />
  );
}

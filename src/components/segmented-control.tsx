import { Pressable, Text, View } from 'react-native';

export type SegmentedOption<T extends string> = { value: T; label: string };

export type SegmentedControlProps<T extends string> = {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  accessibilityLabel: string;
};

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
}: SegmentedControlProps<T>) {
  return (
    <View
      role="radiogroup"
      aria-label={accessibilityLabel}
      className="flex-row gap-1 rounded-xl border border-border bg-background p-1 dark:border-border-dark dark:bg-background-dark">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            role="radio"
            aria-label={option.label}
            aria-checked={selected}
            onPress={() => onChange(option.value)}
            className={`min-h-11 flex-1 items-center justify-center rounded-lg px-2 ${selected ? 'bg-primary dark:bg-primary-dark' : ''}`}>
            <Text
              maxFontSizeMultiplier={1.6}
              className={`text-base font-medium ${selected ? 'text-onPrimary dark:text-onPrimary-dark' : 'text-text dark:text-text-dark'}`}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

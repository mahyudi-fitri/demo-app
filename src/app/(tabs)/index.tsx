import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { APP_NAME, SAMPLE_CARDS } from '@/lib/constants';
import { useCounterStore } from '@/store/counter-store';

export default function HomeScreen() {
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);
  const reset = useCounterStore((state) => state.reset);

  return (
    <Screen>
      <View className="gap-1">
        <ThemedText variant="caption">Welcome to</ThemedText>
        <ThemedText variant="title">{APP_NAME}</ThemedText>
        <ThemedText variant="caption">
          A minimal Expo starter with routing, theming and persisted state.
        </ThemedText>
      </View>

      {SAMPLE_CARDS.map((card) => (
        <Card key={card.id} title={card.title} description={card.description} icon={card.icon} />
      ))}

      <Card
        title="Counter"
        icon="add-circle-outline"
        description="Stored with Zustand and saved between launches.">
        <ThemedText
          variant="title"
          className="py-2 text-center text-5xl"
          accessibilityRole="text"
          accessibilityLabel={`Count: ${count}`}
          accessibilityLiveRegion="polite">
          {count}
        </ThemedText>
        <View className="flex-row gap-3">
          <Button
            label="Decrease"
            icon="remove"
            variant="secondary"
            className="flex-1"
            onPress={decrement}
          />
          <Button label="Increase" icon="add" className="flex-1" onPress={increment} />
        </View>
        <Button
          label="Reset"
          icon="refresh"
          variant="secondary"
          disabled={count === 0}
          accessibilityHint="Sets the count back to zero"
          onPress={reset}
        />
      </Card>
    </Screen>
  );
}

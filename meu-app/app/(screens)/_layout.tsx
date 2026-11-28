import { Stack } from 'expo-router';

export default function LayoutPilha() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#007AFF' },
        headerTintColor: '#FFFFFF',
        headerTitleAlign: 'center',
      }}
    />
  );
}

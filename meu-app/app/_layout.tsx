import { Stack } from 'expo-router';
import { AgriculturaProvider } from '../contexts/AgriculturaContext';

export default function RootLayout() {
  return (
    <AgriculturaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(screens)" />
      </Stack>
    </AgriculturaProvider>
  );
}

import { Stack } from 'expo-router';
import { AgriculturaProvider } from '../contexts/AgriculturaContext';
import { MeisProvider } from '../contexts/MeisContext';

export default function RootLayout() {
  return (
    <AgriculturaProvider>
      <MeisProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="(screens)" />
        </Stack>
      </MeisProvider>
    </AgriculturaProvider>
  );
}

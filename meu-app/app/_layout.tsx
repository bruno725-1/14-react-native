import { Stack } from 'expo-router';
import { AgriculturaProvider } from '../contexts/AgriculturaContext';
import { MeisProvider } from '../contexts/MeisContext';
import { DoacoesProvider } from '../contexts/DoacoesContext';

export default function RootLayout() {
  return (
    <AgriculturaProvider>
      <MeisProvider>
        <DoacoesProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="(screens)" />
          </Stack>
        </DoacoesProvider>
      </MeisProvider>
    </AgriculturaProvider>
  );
}

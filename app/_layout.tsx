import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Caveat_400Regular } from '@expo-google-fonts/caveat';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Caveat_400Regular });

  if (!fontsLoaded) return null;

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#F2F7FD' } }} />
    </>
  );
}

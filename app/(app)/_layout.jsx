import { Stack } from 'expo-router';

export default function AppLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="HomeScreenRegular" />
      <Stack.Screen name="technician-chat" />
      <Stack.Screen name="chat" />
      <Stack.Screen name="admin" />
    </Stack>
  );
}
import { Stack } from 'expo-router';
import { Provider as PaperProvider } from 'react-native-paper';
import { useAuthStore } from '../store/authStore';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { colors } from '../constants/colors';

export default function RootLayout() {
  const { user, isLoading, checkAuthStatus } = useAuthStore();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primary }}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <PaperProvider>
      <Stack screenOptions={{ headerShown: false }}>
        {!user ? (
          <Stack.Screen name="(auth)" />
        ) : (
          <Stack.Screen name="(app)" />
        )}
      </Stack>
    </PaperProvider>
  );
}
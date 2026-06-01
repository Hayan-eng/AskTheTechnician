import { View, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { colors } from '../../constants/colors';
import HomeScreenRegular from './HomeScreenRegular';

export default function IndexRouter() {
  const { user, isTechnician, isLoading } = useAuthStore();
  const isAdmin = user?.email === 'admin@askthetech.com';

  useEffect(() => {
    if (!isLoading) {
      if (isAdmin) {
        router.replace('/(app)/admin');
      } else if (isTechnician) {
        router.replace('/(app)/technician-chat');
      }
    }
  }, [isLoading, isAdmin, isTechnician]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primary }}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (!isTechnician && !isAdmin) {
    return <HomeScreenRegular />;
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primary }}>
      <ActivityIndicator size="large" color={colors.accent} />
    </View>
  );
}
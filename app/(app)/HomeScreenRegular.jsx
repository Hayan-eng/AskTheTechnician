import { View, ScrollView, TouchableOpacity } from 'react-native';
import { Card, Text, IconButton } from 'react-native-paper';
import { router } from 'expo-router';
import { technicians } from '../../constants/technicians';
import { useAuthStore } from '../../store/authStore';
import { colors } from '../../constants/colors';

export default function HomeScreenRegular() {
  const { signOut } = useAuthStore();

  const handleSignOut = async () => {
    await signOut();
    router.replace('/(auth)/sign-in');
  };

  const handleCardPress = (technicianId) => {
    router.push(`/chat?technicianId=${technicianId}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.primary }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20,marginBlockStart: 35 ,backgroundColor: colors.secondary }}>
        <Text variant="titleLarge" style={{ fontWeight: 'bold', color: colors.accent }}>Choose Technician</Text>
        <IconButton icon="logout" size={24} iconColor={colors.accent} onPress={handleSignOut} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 10, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        {technicians.map((tech) => (
          <TouchableOpacity key={tech.id} onPress={() => handleCardPress(tech.id)} style={{ width: '48%', marginBottom: 15 }}>
            <Card style={{ backgroundColor: colors.secondary, borderRadius: 15, elevation: 4 }}>
              <Card.Content style={{ alignItems: 'center', padding: 20 }}>
                <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center', marginBottom: 10 }}>
                  <Text style={{ fontSize: 30 }}>{tech.icon}</Text>
                </View>
                <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>{tech.name}</Text>
                <Text variant="bodySmall" style={{ color: colors.darkGray }}>{tech.specialty}</Text>
              </Card.Content>
            </Card>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
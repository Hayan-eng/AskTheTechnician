import { View, FlatList, ActivityIndicator } from 'react-native';
import { Text, Card, IconButton } from 'react-native-paper';
import { router } from 'expo-router';
import { useState, useEffect } from 'react';
import { databases } from '../../lib/appwrite';
import { useAuthStore } from '../../store/authStore';
import { colors } from '../../constants/colors';

export default function AdminScreen() {
  const { signOut } = useAuthStore();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllMessages();
  }, []);

  const fetchAllMessages = async () => {
    try {
      const response = await databases.listDocuments(
        process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID,
        process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_MESSAGES_ID
      );
      setMessages(response.documents);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.replace('/(auth)/sign-in');
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primary }}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.primary }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between',marginBlockStart: 40, alignItems: 'center', padding: 15, backgroundColor: colors.secondary }}>
        <Text variant="titleLarge" style={{ fontWeight: 'bold', color: colors.accent }}>All Messages</Text>
        <IconButton icon="logout" size={24} iconColor={colors.accent} onPress={handleSignOut} />
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.$id}
        renderItem={({ item }) => (
          <Card style={{ margin: 8, borderRadius: 12, backgroundColor: colors.white }}>
            <Card.Content>
              <Text><Text style={{ fontWeight: 'bold' }}>Sender:</Text> {item.senderId}</Text>
              <Text><Text style={{ fontWeight: 'bold' }}>Technician:</Text> {item.technicianId}</Text>
              <Text><Text style={{ fontWeight: 'bold' }}>Message:</Text> {item.text}</Text>
              <Text><Text style={{ fontWeight: 'bold' }}>Time:</Text> {new Date(item.timestamp).toLocaleString()}</Text>
            </Card.Content>
          </Card>
        )}
      />
    </View>
  );
}
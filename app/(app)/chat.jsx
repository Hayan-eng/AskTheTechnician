import { View, FlatList, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { TextInput, Button, Text, Card, IconButton } from 'react-native-paper';
import { useLocalSearchParams, router } from 'expo-router';
import { useState, useEffect } from 'react';
import { databases, ID } from '../../lib/appwrite';
import { Query } from 'react-native-appwrite';
import { useAuthStore } from '../../store/authStore';
import { colors } from '../../constants/colors';

export default function ChatScreen() {
  const { technicianId, userId } = useLocalSearchParams();
  const { user, isTechnician } = useAuthStore();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const conversationPartnerId = isTechnician ? userId : technicianId;

  useEffect(() => {
    if (conversationPartnerId) {
      fetchMessages();
    }
  }, [conversationPartnerId]);

  const fetchMessages = async () => {
    try {
      const response = await databases.listDocuments(
        process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID,
        process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_MESSAGES_ID,
        [
          Query.or([
            Query.and([
              Query.equal('senderId', user?.$id),
              Query.equal('technicianId', conversationPartnerId)
            ]),
            Query.and([
              Query.equal('senderId', conversationPartnerId),
              Query.equal('technicianId', user?.$id)
            ])
          ])
        ]
      );
      setMessages(response.documents);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim()) return;
    try {
      const recipientId = conversationPartnerId;
      
      await databases.createDocument(
        process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID,
        process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_MESSAGES_ID,
        ID.unique(),
        {
          text: newMessage,
          senderId: user?.$id,
          technicianId: recipientId,
          timestamp: new Date().toISOString(),
          type: isTechnician ? 'technician' : 'user',
        }
      );
      setNewMessage('');
      fetchMessages();
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primary }}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.primary }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={{ flexDirection: 'row', alignItems: 'center',marginBlockStart: 40, padding: 15, backgroundColor: colors.secondary }}>
        <IconButton icon="arrow-right" size={24} iconColor={colors.accent} onPress={() => router.back()} />
        <Text variant="titleLarge" style={{ fontWeight: 'bold', color: colors.accent }}>
          {isTechnician ? 'Chat with User' : 'Chat with Technician'}
        </Text>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.$id}
        renderItem={({ item }) => (
          <View style={{ alignItems: item.senderId === user?.$id ? 'flex-end' : 'flex-start', margin: 10 }}>
            <Card style={{ 
              backgroundColor: item.senderId === user?.$id ? colors.accent : colors.secondary,
              maxWidth: '80%',
              borderRadius: 15
            }}>
              <Card.Content>
                <Text style={{ color: item.senderId === user?.$id ? colors.white : colors.black }}>{item.text}</Text>
              </Card.Content>
            </Card>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 10 }}
      />

      <View style={{ 
        flexDirection: 'row', 
        padding: 12,
        paddingBottom: Platform.OS === 'ios' ? 20 : 90,
        backgroundColor: colors.white,
        borderTopWidth: 1,
        borderTopColor: colors.secondary,
      }}>
        <TextInput
          value={newMessage}
          onChangeText={setNewMessage}
          placeholder="Type your message here..."
          mode="outlined"
          style={{ flex: 1, marginRight: 12, backgroundColor: colors.gray }}
          outlineStyle={{ borderRadius: 30, borderColor: colors.secondary }}
          theme={{ colors: { primary: colors.accent } }}
        />
        <Button 
          mode="contained" 
          onPress={sendMessage}
          buttonColor={colors.accent}
          style={{ borderRadius: 30, justifyContent: 'center' }}
          labelStyle={{ paddingHorizontal: 8 }}
        >
          Send
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
}
import { View, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Text, Card, IconButton, Avatar } from 'react-native-paper';
import { router } from 'expo-router';
import { useState, useEffect } from 'react';
import { databases } from '../../lib/appwrite';
import { Query } from 'react-native-appwrite';
import { useAuthStore } from '../../store/authStore';
import { colors } from '../../constants/colors';

export default function TechnicianChatScreen() {
  const { user, signOut } = useAuthStore();
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchConversations();
  }, []);

  const fetchConversations = async () => {
    try {
      const response = await databases.listDocuments(
        process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID,
        process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_MESSAGES_ID,
        [Query.equal('technicianId', user?.$id)]
      );
      
      const chatsMap = new Map();
      response.documents.forEach(msg => {
        if (!chatsMap.has(msg.senderId)) {
          chatsMap.set(msg.senderId, {
            userId: msg.senderId,
            userName: msg.senderId.slice(0, 8),
            lastMessage: msg.text,
            lastMessageTime: msg.timestamp,
          });
        } else {
          const existing = chatsMap.get(msg.senderId);
          if (new Date(msg.timestamp) > new Date(existing.lastMessageTime)) {
            existing.lastMessage = msg.text;
            existing.lastMessageTime = msg.timestamp;
          }
        }
      });
      
      const conversationsArray = Array.from(chatsMap.values());
      conversationsArray.sort((a, b) => new Date(b.lastMessageTime) - new Date(a.lastMessageTime));
      
      setConversations(conversationsArray);
    } catch (error) {
      console.error('Error fetching conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.replace('/(auth)/sign-in');
  };

  const handleConversationPress = (userId) => {
    router.push(`/chat?userId=${userId}&technicianId=${user?.$id}`);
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
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20,marginBlockStart: 50,backgroundColor: colors.secondary }}>
        <Text variant="titleLarge" style={{ fontWeight: 'bold', color: colors.accent }}>My Conversations</Text>
        <IconButton icon="logout" size={24} iconColor={colors.accent} onPress={handleSignOut} />
      </View>

      {conversations.length === 0 ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text variant="titleMedium" style={{ color: colors.darkGray }}>No messages yet</Text>
          <Text style={{ color: colors.darkGray, marginTop: 5 }}>When a user sends you a message, it will appear here</Text>
        </View>
      ) : (
        <FlatList
          data={conversations}
          keyExtractor={(item) => item.userId}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => handleConversationPress(item.userId)}>
              <Card style={{ margin: 8, borderRadius: 12, backgroundColor: colors.white }}>
                <Card.Content style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Avatar.Text size={50} label={item.userName.slice(0, 2).toUpperCase()} style={{ backgroundColor: colors.accent }} />
                  <View style={{ flex: 1, marginLeft: 15 }}>
                    <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>User: {item.userName}</Text>
                    <Text variant="bodySmall" numberOfLines={1} style={{ color: colors.darkGray }}>{item.lastMessage}</Text>
                    <Text variant="bodySmall" style={{ fontSize: 10, color: colors.darkGray }}>
                      {new Date(item.lastMessageTime).toLocaleString()}
                    </Text>
                  </View>
                </Card.Content>
              </Card>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}
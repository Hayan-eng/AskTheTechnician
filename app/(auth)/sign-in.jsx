import { View, Alert, ActivityIndicator, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { colors } from '../../constants/colors';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signIn } = useAuthStore();

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }
    setIsLoading(true);
    try {
      await signIn(email, password);
      router.replace('/(app)');
    } catch (error) {
      Alert.alert('Login Failed', 'Email or password is incorrect. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20, backgroundColor: colors.primary }}>
      <Text variant="displaySmall" style={{ textAlign: 'center', marginBottom: 40, color: colors.accent, fontWeight: 'bold' }}>
        Ask The Technician
      </Text>

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        mode="outlined"
        autoCapitalize="none"
        keyboardType="email-address"
        style={{ marginBottom: 15, backgroundColor: colors.white }}
        theme={{ colors: { primary: colors.accent } }}
      />

      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        mode="outlined"
        style={{ marginBottom: 25, backgroundColor: colors.white }}
        theme={{ colors: { primary: colors.accent } }}
      />

      <Button
        mode="contained"
        onPress={handleSignIn}
        loading={isLoading}
        disabled={isLoading}
        buttonColor={colors.accent}
        style={{ paddingVertical: 5, borderRadius: 10 }}
      >
        Sign In
      </Button>

      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 20 }}>
        <Text>Don't have an account? </Text>
        <Link href="/(auth)/sign-up" asChild>
          <TouchableOpacity>
            <Text style={{ color: colors.accent, fontWeight: 'bold' }}>Create Account</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}
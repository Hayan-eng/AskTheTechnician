import { View, Alert, ActivityIndicator, ScrollView, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { colors } from '../../constants/colors';

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signUp: signUpAuth } = useAuthStore();

  const handleSignUp = async () => {
    if (!email || !password || !phoneNumber) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    setIsLoading(true);
    try {
      await signUpAuth(email, password, email.split('@')[0]);
      Alert.alert('Success', 'Account created successfully');
      router.replace('/(auth)/sign-in');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to create account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20, backgroundColor: colors.primary }}>
      <Text variant="headlineMedium" style={{ textAlign: 'center', marginBottom: 30, color: colors.accent, fontWeight: 'bold' }}>
        Create New Account
      </Text>

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        mode="outlined"
        autoCapitalize="none"
        keyboardType="email-address"
        style={{ marginBottom: 12, backgroundColor: colors.white }}
        theme={{ colors: { primary: colors.accent } }}
      />

      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        mode="outlined"
        style={{ marginBottom: 12, backgroundColor: colors.white }}
        theme={{ colors: { primary: colors.accent } }}
      />

      <TextInput
        label="Phone Number"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        keyboardType="phone-pad"
        mode="outlined"
        style={{ marginBottom: 20, backgroundColor: colors.white }}
        theme={{ colors: { primary: colors.accent } }}
      />

      <Button
        mode="contained"
        onPress={handleSignUp}
        loading={isLoading}
        disabled={isLoading}
        buttonColor={colors.accent}
        style={{ paddingVertical: 5, borderRadius: 10 }}
      >
        Create Account
      </Button>

      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 20 }}>
        <Text>Already have an account? </Text>
        <Link href="/(auth)/sign-in" asChild>
          <TouchableOpacity>
            <Text style={{ color: colors.accent, fontWeight: 'bold' }}>Sign In</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </ScrollView>
  );
}
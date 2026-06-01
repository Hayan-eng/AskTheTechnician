import { Client, Account, Databases, ID } from 'react-native-appwrite';
import {
  EXPO_PUBLIC_APPWRITE_ENDPOINT,
  EXPO_PUBLIC_APPWRITE_PROJECT_ID,
} from '@env';

const client = new Client()
  .setEndpoint(EXPO_PUBLIC_APPWRITE_ENDPOINT)
  .setProject(EXPO_PUBLIC_APPWRITE_PROJECT_ID)
  .setPlatform('com.yourcompany.askthetechnician');

export const account = new Account(client);
export const databases = new Databases(client);
export { ID };
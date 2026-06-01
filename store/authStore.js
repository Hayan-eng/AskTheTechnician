import { create } from 'zustand';
import { account, databases } from '../lib/appwrite';
import { Query } from 'react-native-appwrite';

export const useAuthStore = create((set) => ({
  user: null,
  isLoading: true,
  isTechnician: false,

  signUp: async (email, password, name) => {
    try {
      const { ID } = await import('react-native-appwrite');
      await account.create(ID.unique(), email, password, name);
      await account.createEmailPasswordSession(email, password);
      const user = await account.get();
      set({ user, isTechnician: false });
      return user;
    } catch (error) {
      console.error('SignUp Error:', error);
      throw error;
    }
  },

  signIn: async (email, password) => {
    try {
      await account.createEmailPasswordSession(email, password);
      const user = await account.get();
      
      let isTechnician = false;
      try {
        const response = await databases.listDocuments(
          process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID,
          process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_TECHNICIANS_ID,
          [Query.equal('userId', user.$id)]
        );
        isTechnician = response.documents.length > 0;
      } catch (error) {
        console.error('Error checking technician status:', error);
      }
      
      set({ user, isTechnician });
      return user;
    } catch (error) {
      console.error('SignIn Error:', error);
      throw error;
    }
  },

  signOut: async () => {
    try {
      await account.deleteSession('current');
      set({ user: null, isTechnician: false });
    } catch (error) {
      console.error('SignOut Error:', error);
    }
  },

  checkAuthStatus: async () => {
    try {
      const user = await account.get();
      
      let isTechnician = false;
      try {
        const response = await databases.listDocuments(
          process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID,
          process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_TECHNICIANS_ID,
          [Query.equal('userId', user.$id)]
        );
        isTechnician = response.documents.length > 0;
      } catch (error) {
        // Ignore error
      }
      
      set({ user, isLoading: false, isTechnician });
    } catch (error) {
      if (error.code === 401) {
        set({ user: null, isLoading: false, isTechnician: false });
      } else {
        console.error('CheckAuth Error:', error);
        set({ user: null, isLoading: false, isTechnician: false });
      }
    }
  },
}));
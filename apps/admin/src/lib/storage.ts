import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// SecureStore on iOS/Android; localStorage on web.
const KEY = 'token';
export const tokenStorage = {
  get: async (): Promise<string | null> =>
    Platform.OS === 'web' ? localStorage.getItem(KEY) : SecureStore.getItemAsync(KEY),
  set: async (v: string) => {
    if (Platform.OS === 'web') localStorage.setItem(KEY, v);
    else await SecureStore.setItemAsync(KEY, v);
  },
  clear: async () => {
    if (Platform.OS === 'web') localStorage.removeItem(KEY);
    else await SecureStore.deleteItemAsync(KEY);
  },
};

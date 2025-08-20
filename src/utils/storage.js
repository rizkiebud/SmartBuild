import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  USER: '@user_data',
  SETTINGS: '@app_settings',
  NOTIFICATIONS: '@notifications',
};

export const storage = {
  // User Management
  saveUser: async (userData) => {
    try {
      const jsonValue = JSON.stringify(userData);
      await AsyncStorage.setItem(STORAGE_KEYS.USER, jsonValue);
      return true;
    } catch (error) {
      console.error('Error saving user data:', error);
      return false;
    }
  },

  getUser: async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      return jsonValue ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error('Error getting user data:', error);
      return null;
    }
  },

  clearUser: async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.USER);
      return true;
    } catch (error) {
      console.error('Error clearing user data:', error);
      return false;
    }
  },

  // Settings Management
  saveSettings: async (settings) => {
    try {
      const jsonValue = JSON.stringify(settings);
      await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, jsonValue);
      return true;
    } catch (error) {
      console.error('Error saving settings:', error);
      return false;
    }
  },

  getSettings: async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
      return jsonValue ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error('Error getting settings:', error);
      return null;
    }
  },

  // Notifications Management
  saveNotifications: async (notifications) => {
    try {
      const jsonValue = JSON.stringify(notifications);
      await AsyncStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, jsonValue);
      return true;
    } catch (error) {
      console.error('Error saving notifications:', error);
      return false;
    }
  },

  getNotifications: async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
      return jsonValue ? JSON.parse(jsonValue) : [];
    } catch (error) {
      console.error('Error getting notifications:', error);
      return [];
    }
  },

  // Clear All Data
  clearAll: async () => {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing all data:', error);
      return false;
    }
  },
};
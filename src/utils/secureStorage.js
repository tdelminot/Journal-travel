// src/utils/secureStorage.js
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const SECURE_KEYS = {
  USER_TOKEN: 'secure_user_token',
  USER_DATA: 'secure_user_data',
  BIOMETRIC: 'secure_biometric',
};

export const secureStorage = {
  // Sauvegarder une donnée sensible
  setItem: async (key, value) => {
    try {
      const stringValue = typeof value === 'string' ? value : JSON.stringify(value);
      await SecureStore.setItemAsync(key, stringValue, {
        keychainService: 'com.traveljournal.app',
        requireAuthentication: false, // Mettre true pour biométrie
      });
      return true;
    } catch (error) {
      console.error('SecureStore save error:', error);
      return false;
    }
  },

  // Récupérer une donnée sensible
  getItem: async (key) => {
    try {
      const value = await SecureStore.getItemAsync(key);
      if (!value) return null;
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    } catch (error) {
      console.error('SecureStore get error:', error);
      return null;
    }
  },

  // Supprimer une donnée sensible
  removeItem: async (key) => {
    try {
      await SecureStore.deleteItemAsync(key);
      return true;
    } catch (error) {
      console.error('SecureStore delete error:', error);
      return false;
    }
  },

  // Effacer toutes les données sécurisées
  clearAll: async () => {
    try {
      for (const key of Object.values(SECURE_KEYS)) {
        await SecureStore.deleteItemAsync(key);
      }
      return true;
    } catch (error) {
      console.error('SecureStore clear error:', error);
      return false;
    }
  },

  // Clés disponibles
  keys: SECURE_KEYS,
};

export default secureStorage;
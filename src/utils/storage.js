// src/utils/storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import secureStorage from './secureStorage';
import { sanitize } from './sanitize';

/**
 * storage.js - Gestion du stockage local avec sécurité
 */

// Clés de stockage
const STORAGE_KEYS = {
  USER_TOKEN: '@travel:user_token',
  USER_DATA: '@travel:user_data',
  THEME: '@travel:theme',
  FAVORITES: '@travel:favorites',
  TRIPS: '@travel:trips',
  SETTINGS: '@travel:settings',
  ONBOARDING_COMPLETED: '@travel:onboarding_completed',
  LAST_SYNC: '@travel:last_sync',
};

// ==================== GÉNÉRIQUE ====================

export const storeData = async (key, value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
    return true;
  } catch (error) {
    console.error(`Erreur sauvegarde ${key}:`, error);
    return false;
  }
};

export const getData = async (key, defaultValue = null) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : defaultValue;
  } catch (error) {
    console.error(`Erreur lecture ${key}:`, error);
    return defaultValue;
  }
};

export const removeData = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Erreur suppression ${key}:`, error);
    return false;
  }
};

export const clearAllData = async () => {
  try {
    await AsyncStorage.clear();
    return true;
  } catch (error) {
    console.error('Erreur vidage:', error);
    return false;
  }
};

// ==================== AUTHENTIFICATION ====================

export const saveUserToken = async (token) => {
  // Stockage sécurisé pour le token
  return secureStorage.setItem('auth_token', token);
};

export const getUserToken = async () => {
  return secureStorage.getItem('auth_token');
};

export const removeUserToken = async () => {
  return secureStorage.removeItem('auth_token');
};

export const saveUserData = async (userData) => {
  const sanitized = sanitize.object(userData);
  return secureStorage.setItem('auth_user', sanitized);
};

export const getUserData = async () => {
  return secureStorage.getItem('auth_user');
};

export const isUserLoggedIn = async () => {
  const token = await secureStorage.getItem('auth_token');
  return token !== null;
};

// ==================== PRÉFÉRENCES ====================

export const saveThemePreference = async (isDarkMode) => {
  return storeData(STORAGE_KEYS.THEME, { isDarkMode });
};

export const getThemePreference = async () => {
  const theme = await getData(STORAGE_KEYS.THEME, { isDarkMode: false });
  return theme.isDarkMode;
};

export const saveSettings = async (settings) => {
  const currentSettings = await getSettings();
  return storeData(STORAGE_KEYS.SETTINGS, { ...currentSettings, ...settings });
};

export const getSettings = async () => {
  const defaultSettings = {
    notificationsEnabled: true,
    language: 'fr',
    autoSync: true,
    saveData: false,
  };
  return getData(STORAGE_KEYS.SETTINGS, defaultSettings);
};

// ==================== FAVORIS (sécurisés) ====================

export const addFavorite = async (destinationId) => {
  const favorites = await getFavorites();
  if (!favorites.includes(destinationId)) {
    favorites.push(sanitize.string(destinationId));
    await secureStorage.setItem('favorites', favorites);
  }
  return true;
};

export const removeFavorite = async (destinationId) => {
  const favorites = await getFavorites();
  const newFavorites = favorites.filter(id => id !== destinationId);
  await secureStorage.setItem('favorites', newFavorites);
  return true;
};

export const isFavorite = async (destinationId) => {
  const favorites = await getFavorites();
  return favorites.includes(destinationId);
};

export const getFavorites = async () => {
  return secureStorage.getItem('favorites') || [];
};

// ==================== VOYAGES (sécurisés) ====================

export const addTrip = async (trip) => {
  const trips = await getTrips();
  const sanitizedTrip = sanitize.destination(trip);
  trips.push({ 
    ...sanitizedTrip, 
    id: Date.now().toString(), 
    createdAt: new Date().toISOString() 
  });
  await secureStorage.setItem('trips', trips);
  return trips;
};

export const getTrips = async () => {
  return secureStorage.getItem('trips') || [];
};

export const updateTrip = async (tripId, updatedData) => {
  const trips = await getTrips();
  const index = trips.findIndex(t => t.id === tripId);
  if (index !== -1) {
    trips[index] = { ...trips[index], ...sanitize.destination(updatedData) };
    await secureStorage.setItem('trips', trips);
  }
  return trips;
};

export const deleteTrip = async (tripId) => {
  const trips = await getTrips();
  const newTrips = trips.filter(t => t.id !== tripId);
  await secureStorage.setItem('trips', newTrips);
  return newTrips;
};

// ==================== ONBOARDING ====================

export const setOnboardingCompleted = async () => {
  return storeData(STORAGE_KEYS.ONBOARDING_COMPLETED, true);
};

export const isOnboardingCompleted = async () => {
  return getData(STORAGE_KEYS.ONBOARDING_COMPLETED, false);
};

// ==================== SYNC ====================

export const setLastSync = async () => {
  return storeData(STORAGE_KEYS.LAST_SYNC, new Date().toISOString());
};

export const getLastSync = async () => {
  return getData(STORAGE_KEYS.LAST_SYNC, null);
};

// ==================== CACHE ====================

export const clearCache = async () => {
  try {
    const userToken = await secureStorage.getItem('auth_token');
    const userData = await secureStorage.getItem('auth_user');
    const favorites = await secureStorage.getItem('favorites');
    const trips = await secureStorage.getItem('trips');
    
    await secureStorage.clearAll();
    
    if (userToken) await secureStorage.setItem('auth_token', userToken);
    if (userData) await secureStorage.setItem('auth_user', userData);
    if (favorites?.length) await secureStorage.setItem('favorites', favorites);
    if (trips?.length) await secureStorage.setItem('trips', trips);
    
    return true;
  } catch (error) {
    console.error('Erreur vidage cache:', error);
    return false;
  }
};

export const getAllData = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const result = await AsyncStorage.multiGet(keys);
    const data = {};
    result.forEach(([key, value]) => {
      try {
        data[key] = JSON.parse(value);
      } catch {
        data[key] = value;
      }
    });
    return data;
  } catch (error) {
    console.error('Erreur exportation:', error);
    return {};
  }
};

// Export par défaut
export default {
  storeData,
  getData,
  removeData,
  clearAllData,
  saveUserToken,
  getUserToken,
  removeUserToken,
  saveUserData,
  getUserData,
  isUserLoggedIn,
  saveThemePreference,
  getThemePreference,
  saveSettings,
  getSettings,
  addFavorite,
  removeFavorite,
  isFavorite,
  getFavorites,
  addTrip,
  getTrips,
  updateTrip,
  deleteTrip,
  setOnboardingCompleted,
  isOnboardingCompleted,
  setLastSync,
  getLastSync,
  clearCache,
  getAllData,
  STORAGE_KEYS,
};
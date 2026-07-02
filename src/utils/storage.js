import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * storage.js - Gestion du stockage local
 * Explore: Persistance des données, AsyncStorage, gestion du cache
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

//  GÉNÉRIQUE 

/**
 * Sauvegarde générique
 */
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

/**
 * Lecture générique
 */
export const getData = async (key, defaultValue = null) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : defaultValue;
  } catch (error) {
    console.error(`Erreur lecture ${key}:`, error);
    return defaultValue;
  }
};

/**
 * Suppression générique
 */
export const removeData = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Erreur suppression ${key}:`, error);
    return false;
  }
};

/**
 * Vider tout le stockage
 */
export const clearAllData = async () => {
  try {
    await AsyncStorage.clear();
    return true;
  } catch (error) {
    console.error('Erreur vidage:', error);
    return false;
  }
};

//  AUTHENTIFICATION 

/**
 * Sauvegarde du token utilisateur
 */
export const saveUserToken = async (token) => {
  return storeData(STORAGE_KEYS.USER_TOKEN, token);
};

/**
 * Récupération du token utilisateur
 */
export const getUserToken = async () => {
  return getData(STORAGE_KEYS.USER_TOKEN);
};

/**
 * Suppression du token (déconnexion)
 */
export const removeUserToken = async () => {
  return removeData(STORAGE_KEYS.USER_TOKEN);
};

/**
 * Sauvegarde des données utilisateur
 */
export const saveUserData = async (userData) => {
  return storeData(STORAGE_KEYS.USER_DATA, userData);
};

/**
 * Récupération des données utilisateur
 */
export const getUserData = async () => {
  return getData(STORAGE_KEYS.USER_DATA, null);
};

/**
 * Vérifie si l'utilisateur est connecté
 */
export const isUserLoggedIn = async () => {
  const token = await getUserToken();
  return token !== null;
};

// ==================== PRÉFÉRENCES ====================

/**
 * Sauvegarde du thème
 */
export const saveThemePreference = async (isDarkMode) => {
  return storeData(STORAGE_KEYS.THEME, { isDarkMode });
};

/**
 * Récupération du thème
 */
export const getThemePreference = async () => {
  const theme = await getData(STORAGE_KEYS.THEME, { isDarkMode: false });
  return theme.isDarkMode;
};

/**
 * Sauvegarde des paramètres
 */
export const saveSettings = async (settings) => {
  const currentSettings = await getSettings();
  return storeData(STORAGE_KEYS.SETTINGS, { ...currentSettings, ...settings });
};

/**
 * Récupération des paramètres
 */
export const getSettings = async () => {
  const defaultSettings = {
    notificationsEnabled: true,
    language: 'fr',
    autoSync: true,
    saveData: false,
  };
  return getData(STORAGE_KEYS.SETTINGS, defaultSettings);
};

//  FAVORIS 

/**
 * Ajouter un favori
 */
export const addFavorite = async (destinationId) => {
  const favorites = await getFavorites();
  if (!favorites.includes(destinationId)) {
    favorites.push(destinationId);
    await storeData(STORAGE_KEYS.FAVORITES, favorites);
  }
  return true;
};

/**
 * Supprimer un favori
 */
export const removeFavorite = async (destinationId) => {
  const favorites = await getFavorites();
  const newFavorites = favorites.filter(id => id !== destinationId);
  await storeData(STORAGE_KEYS.FAVORITES, newFavorites);
  return true;
};

/**
 * Vérifier si une destination est en favori
 */
export const isFavorite = async (destinationId) => {
  const favorites = await getFavorites();
  return favorites.includes(destinationId);
};

/**
 * Récupérer tous les favoris
 */
export const getFavorites = async () => {
  return getData(STORAGE_KEYS.FAVORITES, []);
};

//  VOYAGES 

/**
 * Ajouter un voyage
 */
export const addTrip = async (trip) => {
  const trips = await getTrips();
  trips.push({ ...trip, id: Date.now().toString(), createdAt: new Date().toISOString() });
  await storeData(STORAGE_KEYS.TRIPS, trips);
  return trips;
};

/**
 * Récupérer tous les voyages
 */
export const getTrips = async () => {
  return getData(STORAGE_KEYS.TRIPS, []);
};

/**
 * Mettre à jour un voyage
 */
export const updateTrip = async (tripId, updatedData) => {
  const trips = await getTrips();
  const index = trips.findIndex(t => t.id === tripId);
  if (index !== -1) {
    trips[index] = { ...trips[index], ...updatedData };
    await storeData(STORAGE_KEYS.TRIPS, trips);
  }
  return trips;
};

/**
 * Supprimer un voyage
 */
export const deleteTrip = async (tripId) => {
  const trips = await getTrips();
  const newTrips = trips.filter(t => t.id !== tripId);
  await storeData(STORAGE_KEYS.TRIPS, newTrips);
  return newTrips;
};

//   ONBOARDING  

/**
 * Marquer l'onboarding comme complété
 */
export const setOnboardingCompleted = async () => {
  return storeData(STORAGE_KEYS.ONBOARDING_COMPLETED, true);
};

/**
 * Vérifier si l'onboarding est complété
 */
export const isOnboardingCompleted = async () => {
  return getData(STORAGE_KEYS.ONBOARDING_COMPLETED, false);
};

//   SYNC  

/**
 * Enregistrer la dernière synchronisation
 */
export const setLastSync = async () => {
  return storeData(STORAGE_KEYS.LAST_SYNC, new Date().toISOString());
};

/**
 * Récupérer la dernière synchronisation
 */
export const getLastSync = async () => {
  return getData(STORAGE_KEYS.LAST_SYNC, null);
};

//  CACHE 

/**
 * Vider le cache (données non essentielles)
 */
export const clearCache = async () => {
  try {
    // On garde les données utilisateur, on supprime le reste
    const userToken = await getUserToken();
    const userData = await getUserData();
    const favorites = await getFavorites();
    
    await AsyncStorage.clear();
    
    // Restaurer les données essentielles
    if (userToken) await saveUserToken(userToken);
    if (userData) await saveUserData(userData);
    if (favorites.length) await storeData(STORAGE_KEYS.FAVORITES, favorites);
    
    return true;
  } catch (error) {
    console.error('Erreur vidage cache:', error);
    return false;
  }
};


/**
 * Récupérer toutes les données de l'application
 */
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
  STORAGE_KEYS,
   clearCache,
  getAllData
};
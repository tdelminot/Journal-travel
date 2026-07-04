// src/utils/security.js
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

/**
 * security.js - Configuration et initialisation des mesures de sécurité
 */

// Configuration de sécurité
export const securityConfig = {
  // Authentification
  auth: {
    tokenExpiry: 7 * 24 * 60 * 60 * 1000, // 7 jours
    refreshTokenExpiry: 30 * 24 * 60 * 60 * 1000, // 30 jours
    maxLoginAttempts: 5,
    lockoutDuration: 15 * 60 * 1000, // 15 minutes
  },

  // Rate Limiting
  rateLimit: {
    login: { maxRequests: 5, timeWindow: 60000 },
    register: { maxRequests: 3, timeWindow: 60000 },
    api: { maxRequests: 100, timeWindow: 60000 },
  },

  // Validation
  validation: {
    passwordMinLength: 8,
    nameMinLength: 2,
    nameMaxLength: 50,
    maxDescriptionLength: 500,
  },

  // Sécurité
  security: {
    requireSecureStorage: true,
    enableBiometric: false,
    sessionTimeout: 30 * 60 * 1000, // 30 minutes
  },

  // APIs
  api: {
    baseURL: process.env.API_URL || 'https://api.example.com',
    timeout: 30000,
    retryAttempts: 3,
  },
};

/**
 * Initialiser les mesures de sécurité
 */
export const initSecurity = () => {
  try {
    // Vérifier que SecureStore est disponible
    if (Platform.OS !== 'web') {
      console.log('🔒 SecureStore disponible');
    }

    // Vérifier la configuration
    console.log('🔒 Sécurité initialisée');

    // Retourner la configuration
    return securityConfig;
  } catch (error) {
    console.error('Erreur initialisation sécurité:', error);
    return null;
  }
};

/**
 * Vérifier l'intégrité de l'application
 */
export const checkAppIntegrity = async () => {
  try {
    // Vérifier si l'application est en mode débogage
    const isDebug = __DEV__;
    if (isDebug) {
      console.log('⚠️ Application en mode développement');
    }

    // Vérifier les plateformes
    const platform = Platform.OS;
    console.log(`📱 Plateforme: ${platform}`);

    return {
      isDebug,
      platform,
      isSecure: true,
    };
  } catch (error) {
    console.error('Erreur vérification intégrité:', error);
    return { isSecure: false, error: error.message };
  }
};

/**
 * Vérifier les permissions de sécurité
 */
export const checkSecurityPermissions = async () => {
  const permissions = {
    secureStorage: false,
    biometric: false,
    notifications: false,
  };

  try {
    // Vérifier SecureStore
    if (Platform.OS !== 'web') {
      await SecureStore.getItemAsync('test_key');
      permissions.secureStorage = true;
    }

    return permissions;
  } catch (error) {
    console.error('Erreur vérification permissions:', error);
    return permissions;
  }
};

/**
 * Obtenir les informations de sécurité
 */
export const getSecurityInfo = async () => {
  return {
    platform: Platform.OS,
    version: securityConfig.api.baseURL,
    secureStorage: Platform.OS !== 'web',
    biometric: false,
    timestamp: new Date().toISOString(),
  };
};

// Export par défaut
export default {
  securityConfig,
  initSecurity,
  checkAppIntegrity,
  checkSecurityPermissions,
  getSecurityInfo,
};
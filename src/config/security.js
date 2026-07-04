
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

export default securityConfig;
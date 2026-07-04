// src/utils/auth.js
import secureStorage from './secureStorage';
import validators from './validators';
import sanitize from './sanitize';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

export const auth = {
  // Connexion
  login: async (email, password) => {
    // Validation des entrées
    if (!validators.email(email)) {
      throw new Error('Email invalide');
    }
    if (!validators.password(password)) {
      throw new Error('Mot de passe invalide (min 8 caractères, majuscule, minuscule, chiffre, spécial)');
    }

    // Nettoyer les données
    const cleanEmail = sanitize.string(email);

    try {
      // Simuler un appel API qui devrait être fetch('https://api.example.com/login', { ... })  */
        
      const response = await new Promise((resolve) => {
        setTimeout(() => {
          if (email === 'test@example.com' && password === 'Test123!') {
            resolve({
              ok: true,
              json: () => Promise.resolve({
                token: 'mock-jwt-token-' + Date.now(),
                user: {
                  id: '1',
                  name: 'Sophie Martin',
                  email: cleanEmail,
                },
              }),
            });
          } else {
            resolve({
              ok: false,
              json: () => Promise.resolve({ message: 'Identifiants incorrects' }),
            });
          }
        }, 1000);
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Erreur de connexion');
      }

      const data = await response.json();
      
      // Stockage sécurisé du token
      await secureStorage.setItem(TOKEN_KEY, data.token);
      await secureStorage.setItem(USER_KEY, data.user);

      return data;
    } catch (error) {
      throw error;
    }
  },

  // Déconnexion
  logout: async () => {
    await secureStorage.removeItem(TOKEN_KEY);
    await secureStorage.removeItem(USER_KEY);
  },

  // Récupérer le token
  getToken: async () => {
    return await secureStorage.getItem(TOKEN_KEY);
  },

  // Récupérer l'utilisateur
  getUser: async () => {
    return await secureStorage.getItem(USER_KEY);
  },

  // Vérifier si l'utilisateur est connecté
  isAuthenticated: async () => {
    const token = await secureStorage.getItem(TOKEN_KEY);
    return !!token;
  },

  // Mettre à jour les données utilisateur
  updateUser: async (userData) => {
    const currentUser = await secureStorage.getItem(USER_KEY);
    if (!currentUser) throw new Error('Utilisateur non connecté');
    
    const updatedUser = { ...currentUser, ...userData };
    await secureStorage.setItem(USER_KEY, updatedUser);
    return updatedUser;
  },
};

export default auth;
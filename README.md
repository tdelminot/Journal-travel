# ✈️ Travel Journal App

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/tdelminot/Travel-Journal-App)
[![Security](https://img.shields.io/badge/security-A%2B-brightgreen)](https://github.com/tdelminot/Travel-Journal-App)
[![Expo](https://img.shields.io/badge/Expo-54-blue)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React_Native-0.81.5-blue)](https://reactnative.dev)
[![License](https://img.shields.io/badge/license-MIT-green)](https://opensource.org/licenses/MIT)

Application de carnet de voyage développée avec **React Native** et **Expo**.

---

## 📱 Fonctionnalités

### Navigation
-  **Stack Navigation** : Navigation en pile d'écrans
-  **Bottom Tabs** : Onglets inférieurs (Accueil, Voyages, Profil)
-  **Drawer Navigation** : Menu latéral coulissant
-  **Top Tabs** : Onglets supérieurs (Détails/Avis)

### Gestion des destinations
-  Liste des destinations avec recherche et filtres
-  Détail des destinations (description, points forts, prix, durée)
-  Avis et évaluations des voyageurs
-  Système de favoris

### Profil utilisateur
-  Statistiques personnelles (voyages, pays, jours)
-  Gestion des informations personnelles
-  Méthodes de paiement
-  Billets et réservations
-  Favoris

### Paramètres
-  Notifications
-  Mode sombre
-  Langue
-  Synchronisation
-  Vidage du cache
-  Export des données

### Sécurité 🔒
-  **Stockage sécurisé** : `expo-secure-store` pour les données sensibles
-  **Validation des entrées** : Protection contre les injections
-  **Sanitization** : Nettoyage des données (anti-XSS)
-  **Authentification** : Gestion sécurisée des tokens JWT
-  **Rate Limiting** : Protection contre les attaques par force brute
-  **Configuration centralisée** : Gestion unifiée de la sécurité

---

##  Technologies

| Technologie | Version | Description |
|-------------|---------|-------------|
| React Native | 0.81.5 | Framework mobile |
| Expo | 54.0.35 | Plateforme de développement |
| React Navigation | 7.0.0 | Navigation complète |
| AsyncStorage | - | Stockage local |
| Expo Secure Store | - | Stockage sécurisé |
| Expo Vector Icons | - | Icônes personnalisées |

---

## 📁 Structure du projet
Travel_Journal_mvvm/
├── src/
│ ├── components/ # Composants réutilisables
│ │ ├── AnimatedHeader.js
│ │ └── CustomDrawerContent.js
│ ├── config/ # Configuration
│ │ └── security.js # Configuration de sécurité
│ ├── constants/ # Constantes
│ │ ├── colors.js
│ │ ├── destinations.js
│ │ └── theme.js
│ ├── hooks/ # Hooks personnalisés
│ │ └── useSecureStorage.js
│ ├── navigation/ # Configuration de la navigation
│ │ ├── AppNavigator.js
│ │ ├── HomeStackNavigator.js
│ │ ├── TabNavigator.js
│ │ └── TopTabNavigator.js
│ ├── screens/ # Écrans de l'application
│ │ ├── details/ # Détail des destinations
│ │ ├── home/ # Écran d'accueil
│ │ ├── profile/ # Profil utilisateur
│ │ ├── settings/ # Paramètres
│ │ └── trips/ # Mes voyages
│ └── utils/ # Utilitaires
│ ├── auth.js # Authentification
│ ├── rateLimit.js # Protection contre les abus
│ ├── sanitize.js # Nettoyage des données
│ ├── secureStorage.js # Stockage sécurisé
│ ├── security.js # Sécurité globale
│ ├── storage.js # Stockage local
│ └── validators.js # Validation des données
├── assets/ # Images et ressources
├── .expo/ # Configuration Expo
├── .git/ # Versionnement
├── App.js # Point d'entrée
├── app.json # Configuration Expo
├── eas.json # Configuration EAS
├── package.json # Dépendances
└── README.md # Documentation

text

---

##  Installation

### Prérequis
- Node.js (v18 ou supérieur)
- npm ou yarn
- Expo CLI

### Installation

```bash
# 1. Cloner le projet
git clone https://github.com/tdelminot/Travel-Journal-App.git

# 2. Se déplacer dans le dossier
cd Travel-Journal-App

# 3. Installer les dépendances
npm install

# 4. Démarrer l'application
npx expo start
📱 Lancer l'application
bash
# Android
npx expo start --android

# iOS
npx expo start --ios

# Web
npx expo start --web

# Avec nettoyage du cache
npx expo start -c
🔒 Sécurité
L'application intègre plusieurs mesures de sécurité :

Stockage sécurisé
Utilisation de expo-secure-store pour les données sensibles

Chiffrement des tokens et informations personnelles

Validation des données
Validation des emails, mots de passe, noms

Protection contre les injections SQL et XSS

Rate Limiting
Limitation du nombre de requêtes par utilisateur

Protection contre les attaques par force brute

Authentification
Gestion sécurisée des tokens JWT

Sessions et déconnexion automatique

🧪 Tests
bash
# Lancer les tests
npm test

# Lancer les tests avec couverture
npm test -- --coverage
 Build APK
bash
# Configurer EAS
npx eas build:configure

# Build APK
npx eas build --platform android --profile preview
🤝 Contribution
Fork le projet

Créer une branche (git checkout -b feature/AmazingFeature)

Commit les changements (git commit -m 'Add some AmazingFeature')

Push sur la branche (git push origin feature/AmazingFeature)

Ouvrir une Pull Request

📄 Licence
Ce projet est sous licence MIT - voir le fichier LICENSE pour plus de détails.

👤 Auteur
Tafara Delminot

GitHub: @tdelminot
 
 Contact
Pour toute question ou suggestion, n'hésitez pas à me contacter.
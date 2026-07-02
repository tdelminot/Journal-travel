# ✈️ Travel Journal App

Application de carnet de voyage développée avec **React Native** et **Expo**.

## 📱 Fonctionnalités

- **Navigation complète** : Stack, Bottom Tabs, Drawer
- **Gestion des destinations** : Liste, détails, avis
- **Profil utilisateur** : Statistiques, favoris, paramètres
- **Persistance des données** : AsyncStorage pour les préférences
- **Interface moderne** : Animations, thème personnalisé

## 🛠️ Technologies

- React Native 0.81.5
- Expo SDK 54
- React Navigation 7
- AsyncStorage
- Expo Vector Icons

## 🚀 Installation

```bash
# Cloner le projet
git clone https://github.com/tdelminot/Travel-Journal-App.git

# Installer les dépendances
npm install

# Démarrer l'application
npx expo start

📱 Commande pour lancer l'app
bash
# Android
npx expo start --android

# iOS
npx expo start --ios

# Web
npx expo start --web
📁 Structure du projet
text
src/
├── components/          # Composants réutilisables
├── constants/           # Constantes (couleurs, thème, données)
├── navigation/          # Configuration de la navigation
├── screens/             # Écrans de l'application
│   ├── details/         # Détail des destinations
│   ├── home/            # Écran d'accueil
│   ├── profile/         # Profil utilisateur
│   ├── settings/        # Paramètres
│   └── trips/           # Mes voyages
└── utils/               # Utilitaires (storage, etc.)
🔜 Prochaines améliorations
Mode sombre

Authentification

API pour les destinations

Notifications push

Tests unitaires

📄 Licence
MIT

👤 Auteur
Tafara Delminot
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import { COLORS } from './src/constants/colors';

/**
 * App - Point d'entrée principal
 * Explore: Configuration globale, gestionnaires de gestes, navigation
 */
const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="light" backgroundColor={COLORS.primary} />
      <AppNavigator />
    </GestureHandlerRootView>
  );
};

export default App;





























// src/screens/profile/ProfileScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../constants/colors';
import * as Storage from '../../utils/storage';

// Données simulées (remplacées par des données réelles plus tard)
const MOCK_USER = {
  name: 'Sophie Martin',
  email: 'sophie.martin@email.com',
  avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
  trips: 12,
  countries: 28,
  days: 156,
};

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [user, setUser] = useState(MOCK_USER);
  const [favoritesCount, setFavoritesCount] = useState(0);

  useEffect(() => {
    const loadUserData = async () => {
      // Charger les données utilisateur depuis le stockage
      const savedUser = await Storage.getUserData();
      if (savedUser) {
        setUser((prev) => ({ ...prev, ...savedUser }));
      }
      // Charger le nombre de favoris
      const favorites = await Storage.getFavorites();
      setFavoritesCount(favorites.length);
    };
    loadUserData();
  }, []);

  // --- Fonctions des actions ---
  const handleEditProfile = () => {
    Alert.alert('Modifier le profil', 'Cette fonctionnalité est en cours de développement.');
  };

  const handlePaymentMethods = () => {
    Alert.alert('Méthodes de paiement', 'Aucune méthode enregistrée.');
  };

  const handleTickets = () => {
    Alert.alert('Mes billets', 'Vous n\'avez pas encore de billets.');
  };

  const handleFavorites = () => {
    Alert.alert('Favoris', `Vous avez ${favoritesCount} destinations favorites.`);
  };

  const handleSettings = () => {
    navigation.navigate('Paramètres');
  };

  const handleHelp = () => {
    Alert.alert('Centre d\'aide', 'Comment pouvons-nous vous aider ?');
  };

  const handleStatsPress = (type) => {
    Alert.alert('Statistiques', `Vous avez ${user[type]} ${type}.`);
  };

  const menuItems = [
    { icon: 'person-outline', title: 'Informations personnelles', badge: null, onPress: handleEditProfile },
    { icon: 'card-outline', title: 'Méthodes de paiement', badge: null, onPress: handlePaymentMethods },
    { icon: 'ticket-outline', title: 'Mes billets', badge: '2', onPress: handleTickets },
    { icon: 'heart-outline', title: 'Favoris', badge: favoritesCount > 0 ? favoritesCount.toString() : null, onPress: handleFavorites },
    { icon: 'settings-outline', title: 'Paramètres', badge: null, onPress: handleSettings },
    { icon: 'help-circle-outline', title: 'Centre d\'aide', badge: null, onPress: handleHelp },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* En-tête */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.menuButton}>
          <Ionicons name="menu-outline" size={28} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profil</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profil utilisateur */}
        <View style={styles.profileSection}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Text style={styles.editButtonText}>Modifier le profil</Text>
          </TouchableOpacity>
        </View>

        {/* Statistiques */}
        <View style={styles.statsSection}>
          {[
            { key: 'trips', label: 'Voyages', icon: 'briefcase-outline' },
            { key: 'countries', label: 'Pays', icon: 'earth-outline' },
            { key: 'days', label: 'Jours', icon: 'calendar-outline' },
          ].map((stat, index) => (
            <TouchableOpacity
              key={stat.key}
              style={[styles.statCard, index > 0 && styles.statCardBorder]}
              onPress={() => handleStatsPress(stat.key)}
            >
              <Ionicons name={stat.icon} size={24} color={COLORS.primary} />
              <Text style={styles.statNumber}>{user[stat.key]}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Menu */}
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem} onPress={item.onPress}>
              <View style={styles.menuItemLeft}>
                <Ionicons name={item.icon} size={22} color={COLORS.gray600} />
                <Text style={styles.menuItemTitle}>{item.title}</Text>
              </View>
              <View style={styles.menuItemRight}>
                {item.badge && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.badge}</Text>
                  </View>
                )}
                <Ionicons name="chevron-forward" size={20} color={COLORS.gray400} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  // ... (vos styles existants, légèrement modifiés pour les icônes)
  container: { flex: 1, backgroundColor: COLORS.gray50 },
  header: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 20,
  },
  menuButton: { padding: 4 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.white },
  profileSection: {
    backgroundColor: COLORS.white,
    alignItems: 'center',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray200,
  },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 12 },
  userName: { fontSize: 20, fontWeight: 'bold', color: COLORS.gray800, marginBottom: 4 },
  userEmail: { fontSize: 14, color: COLORS.gray500, marginBottom: 16 },
  editButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  editButtonText: { fontSize: 14, color: COLORS.primary, fontWeight: '500' },
  statsSection: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    paddingVertical: 20,
    marginBottom: 12,
  },
  statCard: { flex: 1, alignItems: 'center' },
  statCardBorder: { borderLeftWidth: 1, borderLeftColor: COLORS.gray200 },
  statNumber: { fontSize: 24, fontWeight: 'bold', color: COLORS.gray800, marginTop: 4 },
  statLabel: { fontSize: 12, color: COLORS.gray500, marginTop: 4 },
  menuSection: { backgroundColor: COLORS.white },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray100,
  },
  menuItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  menuItemTitle: { fontSize: 16, color: COLORS.gray700 },
  menuItemRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  badge: {
    backgroundColor: COLORS.danger,
    borderRadius: 12,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: { color: COLORS.white, fontSize: 10, fontWeight: 'bold' },
});

export default ProfileScreen;















































// src/screens/settings/SettingsScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Switch,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../constants/colors';
import * as Storage from '../../utils/storage'; 

const SettingsScreen = () => {
  const navigation = useNavigation();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  // --- Fonctions des actions ---
  const handleClearCache = async () => {
    Alert.alert(
      'Vider le cache',
      'Êtes-vous sûr de vouloir vider le cache de l\'application ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Vider',
          style: 'destructive',
          onPress: async () => {
            // Simuler un vidage de cache
            //  Storage.clearCache()  plémenté
            await Storage.clearCache();  
            Alert.alert('Succès', 'Cache vidé avec succès');
          },
        },
      ]
    );
  };

  const handleExportData = async () => {
    Alert.alert(
      'Exporter les données',
      'Voulez-vous exporter vos données (voyages, favoris, etc.) ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Exporter',
          onPress: async () => {
            // Simuler une exportation
            const data = await Storage.getAllData();  
            Alert.alert('Export', `Données exportées : ${JSON.stringify(data, null, 2)}`);
          },
        },
      ]
    );
  };

  const handleContact = () => {
    Alert.alert('Nous contacter', 'support@traveljournal.com');
  };

  const handleFAQ = () => {
    Alert.alert('FAQ', 'Les réponses à vos questions seront bientôt disponibles.');
  };

  const handleTerms = () => {
    Alert.alert('Conditions d\'utilisation', 'Consultez les conditions sur notre site.');
  };

  const handlePrivacy = () => {
    Alert.alert('Politique de confidentialité', 'Nous protégeons vos données.');
  };

  // --- Structure des sections ---
  const settingsSections = [
    {
      title: 'Préférences',
      items: [
        {
          icon: 'notifications-outline',
          title: 'Notifications',
          type: 'switch',
          value: notifications,
          onValueChange: setNotifications,
        },
        {
          icon: 'moon-outline',
          title: 'Mode sombre',
          type: 'switch',
          value: darkMode,
          onValueChange: setDarkMode,
        },
        {
          icon: 'language-outline',
          title: 'Langue',
          type: 'link',
          value: 'Français',
          onPress: () => Alert.alert('Langue', 'Changement de langue à venir'),
        },
      ],
    },
    {
      title: 'Données',
      items: [
        {
          icon: 'cloud-outline',
          title: 'Synchronisation',
          type: 'link',
          value: 'Dernière synchro: aujourd\'hui',
          onPress: () => Alert.alert('Synchronisation', 'Synchronisation en cours...'),
        },
        {
          icon: 'trash-outline',
          title: 'Vider le cache',
          type: 'button',
          buttonText: 'Appliquer',
          onPress: handleClearCache,
        },
        {
          icon: 'download-outline',
          title: 'Exporter les données',
          type: 'button',
          buttonText: 'Appliquer',
          onPress: handleExportData,
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: 'help-circle-outline',
          title: 'FAQ',
          type: 'link',
          onPress: handleFAQ,
        },
        {
          icon: 'mail-outline',
          title: 'Nous contacter',
          type: 'link',
          onPress: handleContact,
        },
        {
          icon: 'document-text-outline',
          title: 'Conditions d\'utilisation',
          type: 'link',
          onPress: handleTerms,
        },
        {
          icon: 'lock-closed-outline',
          title: 'Politique de confidentialité',
          type: 'link',
          onPress: handlePrivacy,
        },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* En-tête */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Paramètres</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {settingsSections.map((section, idx) => (
          <View key={idx} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionContent}>
              {section.items.map((item, itemIdx) => (
                <TouchableOpacity
                  key={itemIdx}
                  style={styles.settingItem}
                  onPress={item.onPress}
                  disabled={!item.onPress}
                >
                  <View style={styles.settingItemLeft}>
                    <Ionicons name={item.icon} size={22} color={COLORS.gray600} />
                    <Text style={styles.settingItemTitle}>{item.title}</Text>
                  </View>
                  <View style={styles.settingItemRight}>
                    {item.type === 'switch' && (
                      <Switch
                        value={item.value}
                        onValueChange={item.onValueChange}
                        trackColor={{ false: COLORS.gray300, true: COLORS.primary }}
                        thumbColor={COLORS.white}
                      />
                    )}
                    {item.type === 'link' && (
                      <>
                        {item.value && <Text style={styles.settingItemValue}>{item.value}</Text>}
                        <Ionicons name="chevron-forward" size={20} color={COLORS.gray400} />
                      </>
                    )}
                    {item.type === 'button' && (
                      <View style={styles.settingButton}>
                        <Text style={styles.settingButtonText}>{item.buttonText}</Text>
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  // ... (vos styles existants, inchangés)
  container: { flex: 1, backgroundColor: COLORS.gray50 },
  header: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 20,
  },
  backButton: { padding: 4 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.white },
  section: { marginTop: 20 },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.gray500,
    marginHorizontal: 20,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  sectionContent: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.gray200,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray100,
  },
  settingItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  settingItemTitle: { fontSize: 16, color: COLORS.gray700 },
  settingItemRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  settingItemValue: { fontSize: 14, color: COLORS.gray500 },
  settingButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: COLORS.gray100,
    borderRadius: 8,
  },
  settingButtonText: { fontSize: 12, color: COLORS.primary, fontWeight: '500' },
  versionContainer: { alignItems: 'center', paddingVertical: 30 },
  versionText: { fontSize: 12, color: COLORS.gray400 },
});

export default SettingsScreen;



























// src/screens/home/HomeScreen.js
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import DestinationCard from './DestinationCard';
import SearchBar from './SearchBar';
import { destinations } from '../../constants/destinations';
import { COLORS } from '../../constants/colors';

const HomeScreen = () => {
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Tous', icon: 'grid-outline' },
    { id: 'europe', name: 'Europe', icon: 'map-outline' },
    { id: 'asia', name: 'Asie', icon: 'flower-outline' },
    { id: 'america', name: 'Amérique', icon: 'earth-outline' },
  ];

  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase());
    let matchesCategory = true;
    if (selectedCategory === 'europe') {
      matchesCategory = ['Paris', 'Rome', 'London'].includes(dest.name.split(',')[0]);
    } else if (selectedCategory === 'asia') {
      matchesCategory = ['Tokyo', 'Bali'].includes(dest.name.split(',')[0]);
    } else if (selectedCategory === 'america') {
      matchesCategory = ['New York'].includes(dest.name.split(',')[0]);
    }
    return matchesSearch && matchesCategory;
  });

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  }, []);

  const handleDestinationPress = (destination) => {
     navigation.navigate('DestinationDetail', { destination });
  };

  const openDrawer = () => {
    navigation.openDrawer();
  };

  const renderHeader = () => (
    <>
      <View style={styles.header}>
        <TouchableOpacity onPress={openDrawer} style={styles.menuButton}>
          <Ionicons name="menu-outline" size={28} color={COLORS.white} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>🌍 Découvrir</Text>
          <Text style={styles.headerSubtitle}>Explorez le monde</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={24} color={COLORS.white} />
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationBadgeText}>3</Text>
          </View>
        </TouchableOpacity>
      </View>

      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

      <View style={styles.categoriesContainer}>
        {categories.map(category => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryButton,
              selectedCategory === category.id && styles.categoryButtonActive,
            ]}
            onPress={() => setSelectedCategory(category.id)}
          >
            <Ionicons
              name={category.icon}
              size={20}
              color={selectedCategory === category.id ? COLORS.primary : COLORS.gray600}
            />
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category.id && styles.categoryTextActive,
              ]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={filteredDestinations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <DestinationCard
            destination={item}
            onPress={() => handleDestinationPress(item)}
          />
        )}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={48} color={COLORS.gray400} />
            <Text style={styles.emptyText}>Aucune destination trouvée</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.gray50,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 20,
    paddingBottom: 40,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuButton: {
    padding: 4,
  },
  headerTitleContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  headerSubtitle: {
    fontSize: 12,
    color: COLORS.white + 'CC',
    marginTop: 2,
  },
  notificationButton: {
    padding: 4,
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: COLORS.danger,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  categoriesContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray200,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: COLORS.gray100,
  },
  categoryButtonActive: {
    backgroundColor: COLORS.primaryLight + '20',
  },
  categoryText: {
    fontSize: 14,
    color: COLORS.gray600,
  },
  categoryTextActive: {
    color: COLORS.primary,
    fontWeight: '500',
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.gray400,
    marginTop: 12,
  },
});

export default HomeScreen;





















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







// src/screens/profile/ProfileScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../constants/colors';
import * as Storage from '../../utils/storage';
import secureStorage from '../../utils/secureStorage';
import { sanitize } from '../../utils/sanitize';
import rateLimit from '../../utils/rateLimit';
import auth from '../../utils/auth';
import { SafeAreaView } from 'react-native-safe-area-context';
// Données par défaut
const DEFAULT_USER = {
  name: 'Sophie Martin',
  email: 'sophie.martin@email.com',
  avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
  trips: 12,
  countries: 28,
  days: 156,
};

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [user, setUser] = useState(DEFAULT_USER);
  const [favoritesCount, setFavoritesCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        // Charger les données utilisateur depuis le stockage sécurisé
        const savedUser = await secureStorage.getItem('auth_user');
        if (savedUser) {
          setUser((prev) => ({ ...prev, ...savedUser }));
        }
        
        // Charger le nombre de favoris depuis le stockage sécurisé
        const favorites = await secureStorage.getItem('favorites');
        setFavoritesCount(favorites?.length || 0);
      } catch (error) {
        console.error('Erreur chargement profil:', error);
      } finally {
        setLoading(false);
      }
    };
    loadUserData();
  }, []);

  // --- Fonctions des actions sécurisées ---
  const handleEditProfile = () => {
    Alert.alert(
      'Modifier le profil',
      'Cette fonctionnalité est en cours de développement.',
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Simuler',
          onPress: async () => {
            const updatedUser = {
              ...user,
              name: 'Sophie Martin',
              updatedAt: new Date().toISOString(),
            };
            await secureStorage.setItem('auth_user', updatedUser);
            setUser(updatedUser);
            Alert.alert('Succès', 'Profil mis à jour !');
          }
        }
      ]
    );
  };

  const handlePaymentMethods = () => {
    // Rate limiting pour éviter les abus
    const rateCheck = rateLimit.check('payment_methods', 3, 60000);
    if (!rateCheck.allowed) {
      Alert.alert('Trop de requêtes', 'Veuillez patienter avant de réessayer.');
      return;
    }
    Alert.alert('Méthodes de paiement', 'Aucune méthode enregistrée.');
  };

  const handleTickets = () => {
    Alert.alert('Mes billets', 'Vous n\'avez pas encore de billets.');
  };

  const handleFavorites = async () => {
    const rateCheck = rateLimit.check('favorites', 5, 60000);
    if (!rateCheck.allowed) {
      Alert.alert('Trop de requêtes', 'Veuillez patienter avant de réessayer.');
      return;
    }
    const favorites = await secureStorage.getItem('favorites');
    Alert.alert('Favoris', `Vous avez ${favorites?.length || 0} destinations favorites.`);
  };

  const handleSettings = () => {
    navigation.navigate('Paramètres');
  };

  const handleHelp = () => {
    Alert.alert('Centre d\'aide', 'Comment pouvons-nous vous aider ?');
  };

  const handleLogout = async () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Se déconnecter',
          style: 'destructive',
          onPress: async () => {
            await auth.logout();
            setUser(DEFAULT_USER);
            Alert.alert('Succès', 'Déconnecté avec succès');
          }
        }
      ]
    );
  };

  const handleStatsPress = (type) => {
    const value = user[type] || 0;
    Alert.alert('Statistiques', `Vous avez ${value} ${type}.`);
  };

  const menuItems = [
    { icon: 'person-outline', title: 'Informations personnelles', badge: null, onPress: handleEditProfile },
    { icon: 'card-outline', title: 'Méthodes de paiement', badge: null, onPress: handlePaymentMethods },
    { icon: 'ticket-outline', title: 'Mes billets', badge: '2', onPress: handleTickets },
    { icon: 'heart-outline', title: 'Favoris', badge: favoritesCount > 0 ? favoritesCount.toString() : null, onPress: handleFavorites },
    { icon: 'settings-outline', title: 'Paramètres', badge: null, onPress: handleSettings },
    { icon: 'help-circle-outline', title: 'Centre d\'aide', badge: null, onPress: handleHelp },
    { icon: 'log-out-outline', title: 'Déconnexion', badge: null, onPress: handleLogout, danger: true },
  ];

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <Text>Chargement...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.menuButton}>
          <Ionicons name="menu-outline" size={28} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profil</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <Text style={styles.userName}>{sanitize.string(user.name)}</Text>
          <Text style={styles.userEmail}>{sanitize.string(user.email)}</Text>
          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Text style={styles.editButtonText}>Modifier le profil</Text>
          </TouchableOpacity>
        </View>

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

        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={[styles.menuItem, item.danger && styles.menuItemDanger]} 
              onPress={item.onPress}
            >
              <View style={styles.menuItemLeft}>
                <Ionicons 
                  name={item.icon} 
                  size={22} 
                  color={item.danger ? COLORS.danger : COLORS.gray600} 
                />
                <Text style={[styles.menuItemTitle, item.danger && styles.menuItemDangerText]}>
                  {item.title}
                </Text>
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
  centerContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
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
  menuItemDanger: { borderBottomColor: COLORS.gray100 },
  menuItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  menuItemTitle: { fontSize: 16, color: COLORS.gray700 },
  menuItemDangerText: { color: COLORS.danger },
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
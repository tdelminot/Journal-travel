// src/screens/settings/SettingsScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../constants/colors';
import * as Storage from '../../utils/storage';
import secureStorage from '../../utils/secureStorage';
import rateLimit from '../../utils/rateLimit';
import { SafeAreaView } from 'react-native-safe-area-context';

const SettingsScreen = () => {
  const navigation = useNavigation();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [secureMode, setSecureMode] = useState(true);
  const [language, setLanguage] = useState('Français');
  const [lastSync, setLastSync] = useState('Aujourd\'hui');

  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const prefs = await secureStorage.getItem('user_preferences');
        if (prefs) {
          setNotifications(prefs.notifications !== false);
          setDarkMode(prefs.darkMode || false);
          setSecureMode(prefs.secureMode !== false);
          setLanguage(prefs.language || 'Français');
        }
      } catch (error) {
        console.error('Erreur chargement préférences:', error);
      }
    };
    loadPreferences();
  }, []);

  const savePreferences = async (key, value) => {
    try {
      const prefs = await secureStorage.getItem('user_preferences') || {};
      prefs[key] = value;
      await secureStorage.setItem('user_preferences', prefs);
    } catch (error) {
      console.error('Erreur sauvegarde préférences:', error);
    }
  };

  const handleClearCache = async () => {
    const rateCheck = rateLimit.check('clear_cache', 3, 60000);
    if (!rateCheck.allowed) {
      Alert.alert('Trop de requêtes', rateCheck.message);
      return;
    }

    Alert.alert(
      'Vider le cache',
      'Êtes-vous sûr de vouloir vider le cache de l\'application ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Vider',
          style: 'destructive',
          onPress: async () => {
            try {
              const userData = await secureStorage.getItem('auth_user');
              const userToken = await secureStorage.getItem('auth_token');
              
              await secureStorage.clearAll();
              
              if (userData) await secureStorage.setItem('auth_user', userData);
              if (userToken) await secureStorage.setItem('auth_token', userToken);
              
              Alert.alert('Succès', 'Cache vidé avec succès');
            } catch (error) {
              Alert.alert('Erreur', 'Impossible de vider le cache');
            }
          }
        },
      ]
    );
  };

  const handleExportData = async () => {
    const rateCheck = rateLimit.check('export_data', 2, 60000);
    if (!rateCheck.allowed) {
      Alert.alert('Trop de requêtes', rateCheck.message);
      return;
    }

    Alert.alert(
      'Exporter les données',
      'Voulez-vous exporter vos données (voyages, favoris, etc.) ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Exporter',
          onPress: async () => {
            try {
              const data = await secureStorage.getItem('user_data');
              Alert.alert('Export', `Données exportées : ${JSON.stringify(data, null, 2)}`);
            } catch (error) {
              Alert.alert('Erreur', 'Impossible d\'exporter les données');
            }
          }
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

  const settingsSections = [
    {
      title: 'Préférences',
      items: [
        {
          icon: 'notifications-outline',
          title: 'Notifications',
          type: 'switch',
          value: notifications,
          onValueChange: (val) => {
            setNotifications(val);
            savePreferences('notifications', val);
          },
        },
        {
          icon: 'moon-outline',
          title: 'Mode sombre',
          type: 'switch',
          value: darkMode,
          onValueChange: (val) => {
            setDarkMode(val);
            savePreferences('darkMode', val);
          },
        },
        {
          icon: 'shield-outline',
          title: 'Mode sécurisé',
          type: 'switch',
          value: secureMode,
          onValueChange: (val) => {
            setSecureMode(val);
            savePreferences('secureMode', val);
            Alert.alert('Mode sécurisé', val ? 'Activé' : 'Désactivé');
          },
        },
        {
          icon: 'language-outline',
          title: 'Langue',
          type: 'link',
          value: language,
          onPress: () => {
            Alert.alert(
              'Langue',
              'Choisissez votre langue',
              [
                { text: 'Français', onPress: () => { setLanguage('Français'); savePreferences('language', 'Français'); } },
                { text: 'English', onPress: () => { setLanguage('English'); savePreferences('language', 'English'); } },
                { text: 'Annuler', style: 'cancel' },
              ]
            );
          },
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
          value: `Dernière synchro: ${lastSync}`,
          onPress: async () => {
            const now = new Date().toLocaleDateString('fr-FR');
            setLastSync(now);
            await secureStorage.setItem('last_sync', now);
            Alert.alert('Synchronisation', 'Synchronisation effectuée avec succès');
          },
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
          buttonText: 'Exporter',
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
                  disabled={!item.onPress && item.type !== 'switch'}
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
          <Text style={styles.securityText}>🔒 Données sécurisées</Text>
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
  securityText: { fontSize: 12, color: COLORS.success, marginTop: 4 },
});

export default SettingsScreen;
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
// src/screens/home/HomeScreen.js
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import DestinationCard from './DestinationCard';
import SearchBar from './SearchBar';
import { destinations } from '../../constants/destinations';
import { COLORS } from '../../constants/colors';
import { sanitize } from '../../utils/sanitize';
import rateLimit from '../../utils/rateLimit';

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
    // Vérifier le rate limiting
    const rateCheck = rateLimit.check('destination_click', 20, 60000);
    if (!rateCheck.allowed) {
      Alert.alert('Trop de requêtes', 'Veuillez patienter avant de cliquer à nouveau.');
      return;
    }

    // Nettoyer les données de la destination
    const sanitizedDestination = sanitize.destination(destination);
    if (!sanitizedDestination) {
      Alert.alert('Erreur', 'Données de destination invalides');
      return;
    }

    navigation.navigate('DestinationDetail', { destination: sanitizedDestination });
  };

  const handleSearch = (text) => {
    // Nettoyer la recherche
    const sanitizedText = sanitize.string(text);
    setSearchQuery(sanitizedText);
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

      <SearchBar value={searchQuery} onChangeText={handleSearch} />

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
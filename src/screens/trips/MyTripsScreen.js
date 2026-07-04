// src/screens/trips/MyTripsScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../constants/colors';
import TripCard from './TripCard';  
import * as Storage from '../../utils/storage';
import { SafeAreaView } from 'react-native-safe-area-context';

// Données simulées des voyages
const MOCK_TRIPS = [
  {
    id: '1',
    destination: 'Paris, France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500',
    startDate: '2024-06-10',
    endDate: '2024-06-15',
    status: 'upcoming',
    price: 899,
  },
  {
    id: '2',
    destination: 'Tokyo, Japon',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=500',
    startDate: '2024-03-20',
    endDate: '2024-03-27',
    status: 'completed',
    price: 1299,
    review: 5,
  },
  {
    id: '3',
    destination: 'Bali, Indonésie',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=500',
    startDate: '2024-12-01',
    endDate: '2024-12-08',
    status: 'upcoming',
    price: 699,
  },
];

const MyTripsScreen = () => {
  const navigation = useNavigation();
  const [trips, setTrips] = useState(MOCK_TRIPS);
  const [activeTab, setActiveTab] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  // Charger les voyages depuis le stockage
  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    try {
      const savedTrips = await Storage.getTrips();
      if (savedTrips && savedTrips.length > 0) {
        setTrips(savedTrips);
      }
    } catch (error) {
      console.error('Erreur chargement voyages:', error);
    }
  };

  // Filtrer les voyages
  const filteredTrips = trips.filter(trip => {
    if (activeTab === 'upcoming') return trip.status === 'upcoming';
    if (activeTab === 'completed') return trip.status === 'completed';
    return true;
  });

  // Gérer le clic sur un voyage
  const handleTripPress = (trip) => {
    // Navigation vers le détail de la destination
    navigation.navigate('DestinationDetail', { 
      destination: { 
        name: trip.destination,
        image: trip.image,
        price: trip.price,
        // Ajouter d'autres propriétés si nécessaire
      } 
    });
  };

  // Gérer la suppression d'un voyage
  const handleDeleteTrip = async (trip) => {
    Alert.alert(
      'Supprimer le voyage',
      `Voulez-vous supprimer le voyage à ${trip.destination} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              const updatedTrips = await Storage.deleteTrip(trip.id);
              if (updatedTrips) {
                setTrips(updatedTrips);
                Alert.alert('Succès', 'Voyage supprimé avec succès');
              }
            } catch (error) {
              Alert.alert('Erreur', 'Impossible de supprimer le voyage');
            }
          },
        },
      ]
    );
  };

  // Rafraîchir la liste
  const onRefresh = async () => {
    setRefreshing(true);
    await loadTrips();
    setRefreshing(false);
  };

  // Rendre chaque voyage avec TripCard
  const renderTrip = ({ item }) => (
    <TripCard
      trip={item}
      onPress={() => handleTripPress(item)}
      onDelete={handleDeleteTrip}
      showDeleteButton={true}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* En-tête */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.menuButton}>
          <Ionicons name="menu-outline" size={28} color={COLORS.gray800} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mes Voyages</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => Alert.alert('Ajouter', 'Ajouter un nouveau voyage')}
        >
          <Ionicons name="add" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Onglets de filtrage */}
      <View style={styles.tabBar}>
        {['all', 'upcoming', 'completed'].map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab === 'all' ? 'Tous' : tab === 'upcoming' ? 'À venir' : 'Terminés'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Liste des voyages avec TripCard */}
      <FlatList
        data={filteredTrips}
        keyExtractor={item => item.id}
        renderItem={renderTrip}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="briefcase-outline" size={48} color={COLORS.gray400} />
            <Text style={styles.emptyTitle}>Aucun voyage</Text>
            <Text style={styles.emptySubtitle}>Commencez à planifier votre prochaine aventure</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray200,
  },
  menuButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.gray800,
  },
  addButton: {
    padding: 4,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray200,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: 14,
    color: COLORS.gray500,
  },
  tabTextActive: {
    color: COLORS.primary,
    fontWeight: '500',
  },
  listContent: {
    padding: 16,
    paddingBottom: 20,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.gray600,
    marginTop: 12,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.gray400,
    marginTop: 4,
  },
});

export default MyTripsScreen;
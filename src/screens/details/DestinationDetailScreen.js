// src/screens/details/DestinationDetailScreen.js
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const DestinationDetailScreen = ({ route }) => {
  const navigation = useNavigation();
  const { destination } = route.params || {};
  
  //  Vérification : si destination n'existe pas
  if (!destination) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Destination non trouvée</Text>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backButtonText}>Retour</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image */}
        <Image source={{ uri: destination.image }} style={styles.image} />
        
        {/* Bouton retour */}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>

        {/* Contenu */}
        <View style={styles.content}>
          <Text style={styles.title}>{destination.name}</Text>
          
          {/*  Protection avec ?. pour éviter l'erreur map */}
          <View style={styles.highlightsContainer}>
            <Text style={styles.sectionTitle}>Points forts</Text>
            {destination.highlights?.map((highlight, index) => (
              <View key={index} style={styles.highlightItem}>
                <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                <Text style={styles.highlightText}>{highlight}</Text>
              </View>
            ))}
          </View>

          {/* Description */}
          <Text style={styles.description}>{destination.description}</Text>
          
          {/* Durée */}
          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={20} color="#6366F1" />
            <Text style={styles.infoText}>Durée: {destination.duration}</Text>
          </View>
          
          {/* Prix */}
          <View style={styles.infoRow}>
            <Ionicons name="cash-outline" size={20} color="#6366F1" />
            <Text style={styles.infoText}>Prix: {destination.price}€</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  image: {
    width: width,
    height: 300,
  },
  backBtn: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderRadius: 25,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 10,
  },
  highlightsContainer: {
    marginBottom: 20,
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  highlightText: {
    fontSize: 14,
    color: '#4B5563',
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: '#6B7280',
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 16,
    color: '#374151',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: 'red',
  },
  backButton: {
    marginTop: 20,
    backgroundColor: '#6366F1',
    padding: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: 'white',
  },
});

export default DestinationDetailScreen;
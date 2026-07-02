import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/colors';

/**
 * TripCard - Carte d'affichage d'un voyage
 * Explore: Composant réutilisable, feedback visuel
 */
const TripCard = ({ trip, onPress, onDelete, showDeleteButton = false }) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;
  const opacityAnim = React.useRef(new Animated.Value(1)).current;

  const isUpcoming = trip.status === 'upcoming';
  const isCompleted = trip.status === 'completed';
  const isCancelled = trip.status === 'cancelled';

  const startDate = new Date(trip.startDate).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  
  const endDate = new Date(trip.endDate).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
  });

  const getStatusColor = () => {
    if (isUpcoming) return COLORS.info;
    if (isCompleted) return COLORS.success;
    if (isCancelled) return COLORS.danger;
    return COLORS.gray500;
  };

  const getStatusText = () => {
    if (isUpcoming) return 'À venir';
    if (isCompleted) return 'Terminé';
    if (isCancelled) return 'Annulé';
    return 'En attente';
  };

  const getStatusIcon = () => {
    if (isUpcoming) return 'calendar-outline';
    if (isCompleted) return 'checkmark-circle-outline';
    if (isCancelled) return 'close-circle-outline';
    return 'time-outline';
  };

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.98,
      friction: 5,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 5,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handleDelete = () => {
    Animated.timing(opacityAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => onDelete?.(trip));
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: opacityAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
        style={styles.card}
      >
        {/* Image */}
        <Image source={{ uri: trip.image }} style={styles.image} resizeMode="cover" />

        {/* Badge statut */}
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor() + '20' }]}>
          <Ionicons name={getStatusIcon()} size={12} color={getStatusColor()} />
          <Text style={[styles.statusText, { color: getStatusColor() }]}>
            {getStatusText()}
          </Text>
        </View>

        {/* Contenu */}
        <View style={styles.content}>
          <Text style={styles.destination} numberOfLines={1}>
            {trip.destination}
          </Text>

          <View style={styles.dateContainer}>
            <Ionicons name="calendar-outline" size={14} color={COLORS.gray500} />
            <Text style={styles.dateText}>
              {startDate} - {endDate}
            </Text>
          </View>

          <View style={styles.footer}>
            <View style={styles.priceContainer}>
              <Text style={styles.priceLabel}>Total</Text>
              <Text style={styles.price}>{trip.price}€</Text>
            </View>
            
            {trip.review && (
              <View style={styles.reviewContainer}>
                <Ionicons name="star" size={14} color={COLORS.warning} />
                <Text style={styles.reviewText}>{trip.review}/5</Text>
              </View>
            )}
          </View>

          {/* Bouton supprimer */}
          {showDeleteButton && (
            <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
              <Ionicons name="trash-outline" size={20} color={COLORS.danger} />
            </TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 140,
  },
  statusBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: COLORS.white,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  content: {
    padding: 12,
  },
  destination: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.gray800,
    marginBottom: 6,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  dateText: {
    fontSize: 12,
    color: COLORS.gray500,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  priceLabel: {
    fontSize: 12,
    color: COLORS.gray500,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  reviewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  reviewText: {
    fontSize: 12,
    color: COLORS.gray600,
  },
  deleteButton: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    padding: 8,
  },
});

export default TripCard;
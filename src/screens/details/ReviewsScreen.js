import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/colors';

// Données simulées d'avis
const mockReviews = [
  {
    id: '1',
    userName: 'Marie L.',
    userAvatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    rating: 5,
    date: '2024-02-15',
    comment: 'Magnifique destination ! Les paysages sont à couper le souffle. Je recommande vivement.',
  },
  {
    id: '2',
    userName: 'Thomas D.',
    userAvatar: 'https://randomuser.me/api/portraits/men/2.jpg',
    rating: 4,
    date: '2024-02-10',
    comment: 'Très belle expérience. Seul bémol : un peu trop touristique à mon goût.',
  },
  {
    id: '3',
    userName: 'Julie M.',
    userAvatar: 'https://randomuser.me/api/portraits/women/3.jpg',
    rating: 5,
    date: '2024-02-05',
    comment: 'Un voyage inoubliable ! Les habitants sont accueillants et la cuisine est délicieuse.',
  },
];

/**
 * ReviewsScreen - Écran des avis des voyageurs
 * Explore: Utilisation dans Top Tabs, flatlist horizontale/verticale
 */
const ReviewsScreen = ({ route }) => {
  const { destination } = route.params;
  const [sortBy, setSortBy] = useState('recent');

  const averageRating = mockReviews.reduce((acc, r) => acc + r.rating, 0) / mockReviews.length;

  const renderReview = ({ item }) => (
    <View style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <Image source={{ uri: item.userAvatar }} style={styles.avatar} />
        <View style={styles.reviewHeaderInfo}>
          <Text style={styles.userName}>{item.userName}</Text>
          <View style={styles.ratingStars}>
            {[...Array(5)].map((_, i) => (
              <Ionicons
                key={i}
                name={i < item.rating ? 'star' : 'star-outline'}
                size={14}
                color={COLORS.warning}
              />
            ))}
          </View>
        </View>
        <Text style={styles.reviewDate}>{item.date}</Text>
      </View>
      <Text style={styles.reviewComment}>{item.comment}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Résumé des avis */}
      <View style={styles.summaryContainer}>
        <View style={styles.averageContainer}>
          <Text style={styles.averageRating}>{averageRating.toFixed(1)}</Text>
          <View style={styles.summaryStars}>
            {[...Array(5)].map((_, i) => (
              <Ionicons
                key={i}
                name={i < Math.floor(averageRating) ? 'star' : 'star-outline'}
                size={20}
                color={COLORS.warning}
              />
            ))}
          </View>
          <Text style={styles.totalReviews}>{mockReviews.length} avis</Text>
        </View>

        {/* Distribution des notes */}
        <View style={styles.distributionContainer}>
          {[5, 4, 3, 2, 1].map(rating => {
            const count = mockReviews.filter(r => r.rating === rating).length;
            const percentage = (count / mockReviews.length) * 100;
            return (
              <View key={rating} style={styles.distributionRow}>
                <Text style={styles.distributionRating}>{rating} ★</Text>
                <View style={styles.distributionBar}>
                  <View style={[styles.distributionFill, { width: `${percentage}%` }]} />
                </View>
                <Text style={styles.distributionCount}>{count}</Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Liste des avis */}
      <View style={styles.reviewsHeader}>
        <Text style={styles.reviewsTitle}>Avis des voyageurs</Text>
        <View style={styles.sortButtons}>
          <TouchableOpacity
            style={[styles.sortButton, sortBy === 'recent' && styles.sortButtonActive]}
            onPress={() => setSortBy('recent')}
          >
            <Text style={[styles.sortButtonText, sortBy === 'recent' && styles.sortButtonTextActive]}>
              Récents
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.sortButton, sortBy === 'rating' && styles.sortButtonActive]}
            onPress={() => setSortBy('rating')}
          >
            <Text style={[styles.sortButtonText, sortBy === 'rating' && styles.sortButtonTextActive]}>
              Meilleurs
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={mockReviews}
        keyExtractor={item => item.id}
        renderItem={renderReview}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  summaryContainer: {
    backgroundColor: COLORS.gray50,
    padding: 20,
    marginBottom: 16,
  },
  averageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  averageRating: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.gray800,
  },
  summaryStars: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 4,
  },
  totalReviews: {
    fontSize: 14,
    color: COLORS.gray500,
    marginTop: 8,
  },
  distributionContainer: {
    gap: 8,
  },
  distributionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  distributionRating: {
    width: 40,
    fontSize: 12,
    color: COLORS.gray600,
  },
  distributionBar: {
    flex: 1,
    height: 6,
    backgroundColor: COLORS.gray200,
    borderRadius: 3,
    overflow: 'hidden',
  },
  distributionFill: {
    height: '100%',
    backgroundColor: COLORS.warning,
  },
  distributionCount: {
    width: 30,
    fontSize: 12,
    color: COLORS.gray500,
    textAlign: 'right',
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  reviewsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.gray800,
  },
  sortButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  sortButton: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: COLORS.gray100,
  },
  sortButtonActive: {
    backgroundColor: COLORS.primaryLight + '20',
  },
  sortButtonText: {
    fontSize: 12,
    color: COLORS.gray600,
  },
  sortButtonTextActive: {
    color: COLORS.primary,
    fontWeight: '500',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  reviewCard: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray200,
    paddingVertical: 16,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  reviewHeaderInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.gray800,
    marginBottom: 2,
  },
  ratingStars: {
    flexDirection: 'row',
    gap: 2,
  },
  reviewDate: {
    fontSize: 12,
    color: COLORS.gray400,
  },
  reviewComment: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.gray600,
  },
});

export default ReviewsScreen;
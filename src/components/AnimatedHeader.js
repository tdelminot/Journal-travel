import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../constants/colors';

const { width } = Dimensions.get('window');
const HEADER_HEIGHT = 100;
const COLLAPSED_HEIGHT = 70;

/**
 * AnimatedHeader - En-tête animé qui se réduit au scroll
 * Explore: Animations de transition, micro-interactions, feedback
 */
const AnimatedHeader = ({
  title,
  subtitle,
  showBackButton = false,
  showMenuButton = false,
  showNotificationButton = false,
  scrollY,
  onMenuPress,
  onNotificationPress,
}) => {
  const navigation = useNavigation();
  
  // Valeurs par défaut pour scrollY si non fourni
  const defaultScrollY = useRef(new Animated.Value(0)).current;
  const animatedScrollY = scrollY || defaultScrollY;

  // Interpolations pour l'animation
  const headerHeight = animatedScrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [HEADER_HEIGHT, COLLAPSED_HEIGHT],
    extrapolate: 'clamp',
  });

  const titleScale = animatedScrollY.interpolate({
    inputRange: [0, 50, 100],
    outputRange: [1, 0.9, 0.8],
    extrapolate: 'clamp',
  });

  const titleTranslateY = animatedScrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, -15],
    extrapolate: 'clamp',
  });

  const subtitleOpacity = animatedScrollY.interpolate({
    inputRange: [0, 50, 80],
    outputRange: [1, 0.5, 0],
    extrapolate: 'clamp',
  });

  const iconSize = animatedScrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [24, 20],
    extrapolate: 'clamp',
  });

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <Animated.View style={[styles.container, { height: headerHeight }]}>
      {/* Boutons latéraux */}
      <View style={styles.leftButtons}>
        {showBackButton && (
          <TouchableOpacity onPress={handleBack} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={iconSize} color={COLORS.white} />
          </TouchableOpacity>
        )}
        {showMenuButton && (
          <TouchableOpacity onPress={onMenuPress} style={styles.iconButton}>
            <Ionicons name="menu-outline" size={iconSize} color={COLORS.white} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.rightButtons}>
        {showNotificationButton && (
          <TouchableOpacity onPress={onNotificationPress} style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={iconSize} color={COLORS.white} />
            <View style={styles.notificationBadge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </TouchableOpacity>
        )}
      </View>

      {/* Titre animé */}
      <Animated.View
        style={[
          styles.titleContainer,
          {
            transform: [
              { scale: titleScale },
              { translateY: titleTranslateY },
            ],
          },
        ]}
      >
        <Text style={styles.title}>{title}</Text>
        {subtitle && (
          <Animated.Text style={[styles.subtitle, { opacity: subtitleOpacity }]}>
            {subtitle}
          </Animated.Text>
        )}
      </Animated.View>

      {/* Ligne de progression au scroll */}
      <Animated.View
        style={[
          styles.progressBar,
          {
            width: animatedScrollY.interpolate({
              inputRange: [0, 1000],
              outputRange: ['0%', '100%'],
              extrapolate: 'clamp',
            }),
          },
        ]}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 16,
    position: 'relative',
    zIndex: 10,
  },
  leftButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  rightButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: COLORS.danger,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  titleContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 48,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.white + 'CC',
    marginTop: 4,
  },
  progressBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: 3,
    backgroundColor: COLORS.white,
  },
});

export default AnimatedHeader;
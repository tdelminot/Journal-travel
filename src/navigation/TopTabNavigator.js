// src/navigation/TopTabNavigator.js
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { View, Text } from 'react-native';
import DestinationDetailScreen from '../screens/details/DestinationDetailScreen';
import ReviewsScreen from '../screens/details/ReviewsScreen';
import { COLORS } from '../constants/colors';

const TopTab = createMaterialTopTabNavigator();

const TopTabNavigator = ({ route }) => {
  // Récupérer la destination
  const destination = route?.params?.destination;

  // Si pas de destination, afficher un message
  if (!destination) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Destination non trouvée</Text>
      </View>
    );
  }

  return (
    <TopTab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: COLORS.white,
          elevation: 4,
          shadowColor: COLORS.black,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
        tabBarIndicatorStyle: {
          backgroundColor: COLORS.primary,
          height: 3,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray500,
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: '600',
          textTransform: 'capitalize',
        },
      }}
    >
      <TopTab.Screen
        name="Details"
        component={DestinationDetailScreen}
        initialParams={{ destination }}
        options={{ 
          title: '📋 Détails',
        }}
      />
      <TopTab.Screen
        name="ReviewsTab"
        component={ReviewsScreen}
        initialParams={{ destination }}
        options={{ 
          title: '⭐ Avis',
        }}
      />
    </TopTab.Navigator>
  );
};

export default TopTabNavigator;
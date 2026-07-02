// src/navigation/StackNavigator.js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/home/HomeScreen';
import DestinationDetailScreen from '../screens/details/DestinationDetailScreen';
import ReviewsScreen from '../screens/details/ReviewsScreen';
import TopTabNavigator from './TopTabNavigator';
import MyTripsScreen from '../screens/trips/MyTripsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Stack = createNativeStackNavigator();

const StackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* Écran d'accueil */}
      <Stack.Screen name="Home" component={HomeScreen} />
      
      {/* Écran détail avec Top Tabs - Le header est visible ici */}
      <Stack.Screen 
        name="DestinationDetail" 
        component={TopTabNavigator}
        options={{
          headerShown: true,
          headerTitle: 'Détails',
          headerBackTitle: 'Retour',
          headerStyle: {
            backgroundColor: '#6366F1',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      />
      
      {/* Écran avis (pour navigation directe) */}
      <Stack.Screen 
        name="Reviews" 
        component={ReviewsScreen}
        options={{
          headerShown: true,
          headerTitle: 'Avis',
          headerBackTitle: 'Retour',
          headerStyle: {
            backgroundColor: '#6366F1',
          },
          headerTintColor: '#FFFFFF',
        }}
      />
      
      {/* Écran voyages (si on veut y accéder depuis le Stack) */}
      <Stack.Screen 
        name="MyTrips" 
        component={MyTripsScreen}
        options={{
          headerShown: true,
          headerTitle: 'Mes Voyages',
          headerBackTitle: 'Retour',
          headerStyle: {
            backgroundColor: '#6366F1',
          },
          headerTintColor: '#FFFFFF',
        }}
      />
      
      {/* Écran profil (si on veut y accéder depuis le Stack) */}
      <Stack.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          headerShown: true,
          headerTitle: 'Profil',
          headerBackTitle: 'Retour',
          headerStyle: {
            backgroundColor: '#6366F1',
          },
          headerTintColor: '#FFFFFF',
        }}
      />
    </Stack.Navigator>
  );
};

export default StackNavigator;
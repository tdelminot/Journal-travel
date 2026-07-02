// src/navigation/HomeStackNavigator.js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/home/HomeScreen';
import TopTabNavigator from './TopTabNavigator';
import ReviewsScreen from '../screens/details/ReviewsScreen';
import { COLORS } from '../constants/colors';

const Stack = createNativeStackNavigator();

const HomeStackNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="HomeScreen"
      screenOptions={{
        headerShown: false,
      }}
    >
      {/*  Écran d'accueil */}
      <Stack.Screen 
        name="HomeScreen" 
        component={HomeScreen}
      />
      
      {/*  DestinationDetail - Utilise TopTabNavigator qui contient DestinationDetailScreen */}
      <Stack.Screen 
        name="DestinationDetail"
        component={TopTabNavigator}
        options={{
          headerShown: true,
          headerTitle: 'Détails',
          headerBackTitle: 'Retour',
          headerStyle: {
            backgroundColor: COLORS.primary,
          },
          headerTintColor: COLORS.white,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      />
      
      {/*   Reviews - Pour navigation directe */}
      <Stack.Screen 
        name="Reviews" 
        component={ReviewsScreen}
        options={{
          headerShown: true,
          headerTitle: 'Avis',
          headerBackTitle: 'Retour',
          headerStyle: {
            backgroundColor: COLORS.primary,
          },
          headerTintColor: COLORS.white,
        }}
      />
    </Stack.Navigator>
  );
};

export default HomeStackNavigator;
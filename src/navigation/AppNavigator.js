// src/navigation/AppNavigator.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import SettingsScreen from '../screens/settings/SettingsScreen';
import { COLORS } from '../constants/theme';

const Drawer = createDrawerNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          headerShown: false,
          drawerActiveTintColor: COLORS.primary,
          drawerInactiveTintColor: COLORS.gray600,
          drawerStyle: {
            backgroundColor: COLORS.white,
            width: 280,
          },
        }}
      >
        <Drawer.Screen 
          name="MainApp" 
          component={TabNavigator}
          options={{
            drawerLabel: 'Accueil',
          }}
        />
        
        <Drawer.Screen 
          name="Paramètres"   
          component={SettingsScreen}
          options={{
            drawerLabel: 'Paramètres',
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
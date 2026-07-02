import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import { COLORS } from './src/constants/colors';

/**
 * App - Point d'entrée principal
 * Explore: Configuration globale, gestionnaires de gestes, navigation
 */
const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="light" backgroundColor={COLORS.primary} />
      <AppNavigator />
    </GestureHandlerRootView>
  );
};

export default App;
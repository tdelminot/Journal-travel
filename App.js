// App.js
import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { COLORS } from './src/constants/colors';
import { initSecurity } from './src/utils/security';
import rateLimit from './src/utils/rateLimit';

/**
 * App - Point d'entrée principal avec sécurisation
 */
const App = () => {
  useEffect(() => {
    // Initialiser les mesures de sécurité
    if (typeof initSecurity === 'function') {
      initSecurity();
    }
    
    // Nettoyer le rate limiting périodiquement
    const interval = setInterval(() => {
      if (typeof rateLimit?.cleanup === 'function') {
        rateLimit.cleanup();
      }
    }, 300000); // 5 minutes

    return () => clearInterval(interval);
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="light" backgroundColor={COLORS.primary} />
        <AppNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
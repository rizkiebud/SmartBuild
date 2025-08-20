import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Platform,
} from 'react-native';

// Import Components
import LoginScreen from './components/LoginScreen';
import SplashScreen from './components/SplashScreen';

// Import Navigation
import AppNavigator from './navigation/AppNavigator';

// Import Data
import { dummyData } from './data/dummyData';

// Import Utils
import { storage } from './utils/storage';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Simulate splash screen delay
      setTimeout(async () => {
        // Check if user is already logged in
        const userData = await storage.getUser();
        if (userData) {
          setUser(userData);
          setIsLoggedIn(true);
        }
        setIsLoading(false);
      }, 2000);
    } catch (error) {
      console.error('Error initializing app:', error);
      setIsLoading(false);
    }
  };

  const handleLogin = async (userData) => {
    try {
      await storage.saveUser(userData);
      setUser(userData);
      setIsLoggedIn(true);
    } catch (error) {
      console.error('Error during login:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await storage.clearUser();
      setUser(null);
      setIsLoggedIn(false);
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };
 
  const handleEmergencyCall = () => {
    // Handle emergency call logic - now handled by EmergencyCall component
    console.log('Emergency call triggered from Dashboard');
  };

  // Show splash screen while loading
  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#2196F3" />
        <SplashScreen />
      </SafeAreaView>
    );
  }

  // Show login screen if not logged in
  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
        <LoginScreen onLogin={handleLogin} />
      </SafeAreaView>
    );
  }

  // Main app with navigation
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2196F3" />
      <AppNavigator 
        user={user}
        onLogout={handleLogout}
        onEmergencyCall={handleEmergencyCall}
        dummyData={dummyData}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});

export default App;
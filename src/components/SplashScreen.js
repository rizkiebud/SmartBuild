import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, ActivityIndicator } from 'react-native';
import { SplashStyles } from '../styles/componenStyles';

const SplashScreen = () => {
  const fadeAnimation = useRef(new Animated.Value(0)).current;
  const scaleAnimation = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    // Animate entrance
    Animated.parallel([
      Animated.timing(fadeAnimation, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnimation, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnimation, scaleAnimation]);

  return (
    <View style={SplashStyles.container}>
      <Animated.View 
        style={[
          SplashStyles.logo,
          {
            opacity: fadeAnimation,
            transform: [{ scale: scaleAnimation }]
          }
        ]}
      >
        <Text style={SplashStyles.logoText}>🏠</Text>
      </Animated.View>
      
      <Animated.Text 
        style={[
          SplashStyles.appName,
          { opacity: fadeAnimation }
        ]}
      >
        JagaRumah
      </Animated.Text>
      
      <Animated.Text 
        style={[
          SplashStyles.tagline,
          { opacity: fadeAnimation }
        ]}
      >
        Smart Home Security System
      </Animated.Text>
      
      <View style={SplashStyles.loadingContainer}>
        <ActivityIndicator size="large" color="#FFFFFF" />
        <Text style={SplashStyles.loadingText}>Loading...</Text>
      </View>
    </View>
  );
};

export default SplashScreen;
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert,
  KeyboardAvoidingView,
  Platform 
} from 'react-native';
import { LoginStyles } from '../styles/componenStyles';

const LoginScreen = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    
    try {
      // Simulate login API call
      setTimeout(() => {
        const userData = {
          name: 'John Doe',
          email: email,
          phone: '+62812345678',
          address: 'Jl. Sudirman No. 123, Jakarta',
        };
        
        onLogin(userData);
        setLoading(false);
      }, 1500);
    } catch (error) {
      setLoading(false);
      Alert.alert('Error', 'Login failed. Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView 
      style={LoginStyles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Logo */}
      <View style={LoginStyles.logo}>
        <Text style={LoginStyles.logoText}>🏠</Text>
      </View>
      
      {/* Title */}
      <Text style={LoginStyles.title}>Welcome to JagaRumah</Text>
      
      {/* Email Input */}
      <View style={LoginStyles.inputContainer}>
        <TextInput
          style={LoginStyles.input}
          placeholder="Email"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>
      
      {/* Password Input */}
      <View style={LoginStyles.inputContainer}>
        <TextInput
          style={LoginStyles.input}
          placeholder="Password"
          placeholderTextColor="#999"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>
      
      {/* Login Button */}
      <TouchableOpacity 
        style={[
          LoginStyles.loginButton,
          { opacity: loading ? 0.7 : 1 }
        ]}
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={LoginStyles.loginButtonText}>
          {loading ? 'Logging in...' : 'Login'}
        </Text>
      </TouchableOpacity>
      
      {/* Demo credentials hint */}
      <View style={{ marginTop: 20, padding: 16, backgroundColor: '#f0f0f0', borderRadius: 8 }}>
        <Text style={{ fontSize: 12, color: '#666', textAlign: 'center' }}>
          Demo: Use any email and password to login
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;
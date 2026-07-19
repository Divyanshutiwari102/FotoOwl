// src/screens/Auth/SignInScreen.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginFailure, loginSuccess } from '../../redux/slices/authSlice';
import { navigate } from '../../navigation/RootNavigation';
import Header from '../../components/Header/Header';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ScreenWrapper from '../../components/ScreenWrapper/ScreenWrapper';
import Avatar from '../../components/Avatar/Avatar';

const SignInScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, token, isAuthenticated, loading: authLoading, error } = useSelector((state: any) => state.auth);
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    // Simulate API call - in a real app, you would call your backend
    setLoading(true);
    dispatch(loginStart());

    // Mock API call
    setTimeout(() => {
      // Simulate successful login
      const mockUser = {
        id: '1',
        name: 'John Doe',
        email: email,
        mobile: '1234567890',
        gender: 'male' as const,
        address: '123 Main St',
        city: 'Anytown',
      };
      const mockToken = 'fake-jwt-token';

      dispatch(loginSuccess({ token: mockToken, user: mockUser }));
      navigate('Main'); // Navigate to main app tabs
      setLoading(false);
    }, 1500);
  };

  const handleNavigateToSignUp = () => {
    navigate('SignUp');
  };

  if (authLoading || loading) {
    // Show loading indicator
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.container}>
      <ScreenWrapper padding={false}>
        <View style={styles.content}>
          <Avatar size={80} label="Welcome Back" initials={false} />
          <Text style={styles.title}>Sign In</Text>

          <Input
            label="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Input
            label="Password"
            value={password}
            onChangeText={setPassword}
            isSecureTextEntry
          />

          <Button title="Sign In" onPress={handleLoading} loading={loading} />

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account?</Text>
            <TouchableOpacity onPress={handleNavigateToSignUp} style={styles.signUpLink}>
              <Text style={styles.signUpText}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScreenWrapper>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 24,
    color: '#2c3e50',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  signUpLink: {
    marginLeft: 8,
  },
  signUpText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3498db',
  },
});

export default SignInScreen;
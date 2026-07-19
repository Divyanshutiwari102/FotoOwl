// src/screens/Auth/SignUpScreen.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { registerStart, registerFailure, registerSuccess } from '../../redux/slices/authSlice';
import { navigate } from '../../navigation/RootNavigation';
import Header from '../../components/Header/Header';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ScreenWrapper from '../../components/ScreenWrapper/ScreenWrapper';
import Avatar from '../../components/Avatar/Avatar';

const SignUpScreen = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    gender: 'male' as const,
    address: '',
    city: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const { user, token, isAuthenticated, loading: authLoading, error } = useSelector((state: any) => state.auth);
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();

  const handleRegister = () => {
    const { name, email, mobile, gender, address, city, password, confirmPassword } = formData;

    // Basic validation
    if (!name || !email || !mobile || !address || !city || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      Alert.alert('Error', 'Please enter a valid 10-digit mobile number');
      return;
    }

    // Simulate API call
    setLoading(true);
    dispatch(registerStart());

    // Mock API call
    setTimeout(() => {
      // Simulate successful registration
      const newUser = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        email,
        mobile,
        gender,
        address,
        city,
      };
      const mockToken = 'fake-jwt-token';

      dispatch(registerSuccess({ token: mockToken, user: newUser }));
      navigate('Main'); // Navigate to main app tabs
      setLoading(false);
    }, 1500);
  };

  const handleNavigateToSignIn = () => {
    navigate('SignIn');
  };

  if (authLoading || loading) {
    // Show loading indicator
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ScreenWrapper padding={false}>
          <View style={styles.content}>
            <Avatar size={80} label="Create Account" initials={false} />
            <Text style={styles.title}>Sign Up</Text>

            <Input
              label="Full Name"
              value={formData.name}
              onChangeText={(text) => setFormData(prev => ({ ...prev, name: text }))}
              autoCapitalize="words"
            />

            <Input
              label="Email"
              value={formData.email}
              onChangeText={(text) => setFormData(prev => ({ ...prev, email: text }))}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Input
              label="Mobile Number"
              value={formData.mobile}
              onChangeText={(text) => setFormData(prev => ({ ...prev, mobile: text }))}
              keyboardType="phone-pad"
            />

            <Input
              label="Address"
              value={formData.address}
              onChangeText={(text) => setFormData(prev => ({ ...prev, address: text }))}
            />

            <Input
              label="City"
              value={formData.city}
              onChangeText={(text) => setFormData(prev => ({ ...prev, city: text }))}
            />

            {/* Gender selection would go here - simplified for now */}
            <View style={styles.genderSection}>
              <Text style={styles.label}>Gender</Text>
              <View style={styles.genderOptions}>
                <TouchableOpacity
                  style={[styles.genderOption, formData.gender === 'male' && { backgroundColor: '#e3f2fd', borderColor: '#2196f3' }]}
                  onPress={() => setFormData(prev => ({ ...prev, gender: 'male' as const }))}
                >
                  <Text style={[styles.genderText, formData.gender === 'male' && { color: '#2196f3', fontWeight: '600' }]}>
                    Male
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.genderOption, formData.gender === 'female' && { backgroundColor: '#fce4ec', borderColor: '#e91e63' }]}
                  onPress={() => setFormData(prev => ({ ...prev, gender: 'female' as const }))}
                >
                  <Text style={[styles.genderText, formData.gender === 'female' && { color: '#e91e63', fontWeight: '600' }]}>
                    Female
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.genderOption, formData.gender === 'other' && { backgroundColor: '#e8f5e9', borderColor: '#4caf50' }]}
                  onPress={() => setFormData(prev => ({ ...prev, gender: 'other' as const }))}
                >
                  <Text style={[styles.genderText, formData.gender === 'other' && { color: '#4caf50', fontWeight: '600' }]}>
                    Other
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <Input
              label="Password"
              value={formData.password}
              onChangeText={(text) => setFormData(prev => ({ ...prev, password: text }))}
              isSecureTextEntry
            />

            <Input
              label="Confirm Password"
              value={formData.confirmPassword}
              onChangeText={(text) => setFormData(prev => ({ ...prev, confirmPassword: text }))}
              isSecureTextEntry
              error={formData.password !== formData.confirmPassword && formData.confirmPassword.length > 0}
            />

            <Button title="Create Account" onPress={handleRegister} loading={loading} />

            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account?</Text>
              <TouchableOpacity onPress={handleNavigateToSignIn} style={styles.signInLink}>
                <Text style={styles.signInText}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScreenWrapper>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 24,
    color: '#2c3e50',
  },
  genderSection: {
    width: '100%',
    marginVertical: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#424242',
    marginBottom: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 4,
  },
  genderOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  genderOption: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  genderText: {
    fontSize: 12,
    textAlign: 'center',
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
  signInLink: {
    marginLeft: 8,
  },
  signInText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3498db',
  },
});

export default SignUpScreen;
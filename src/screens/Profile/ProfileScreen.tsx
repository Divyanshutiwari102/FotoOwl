// src/screens/Profile/ProfileScreen.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfileStart, updateProfileSuccess, updateProfileFailure, loadProfile } from '../../redux/slices/profileSlice';
import Header from '../../components/Header/Header';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import Avatar from '../../components/Avatar/Avatar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ScreenWrapper from '../../components/ScreenWrapper/ScreenWrapper';

const ProfileScreen = () => {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state: any) => state.profile);
  const [editMode, setEditMode] = useState(false);
  const [formValues, setFormValues] = useState<any>({});

  useEffect(() => {
    if (user) {
      setFormValues(user);
    }
    // Load profile on mount if not loaded
    if (!user && !loading) {
      dispatch(loadProfile(/* userId from auth */));
    }
  }, [user, dispatch, loading]);

  const handleEditPress = () => {
    setEditMode(true);
  };

  const handleSavePress = () => {
    // Validate form
    if (!formValues.name || !formValues.email) {
      Alert.alert('Validation Error', 'Name and email are required');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formValues.email)) {
      Alert.alert('Validation Error', 'Please enter a valid email address');
      return;
    }

    // Validate phone number (if provided)
    if (formValues.mobile && !/^\d{10}$/.test(formValues.mobile)) {
      Alert.alert('Validation Error', 'Mobile number must be 10 digits');
      return;
    }

    // Dispatch update
    dispatch(updateProfileStart());

    // Simulate API call
    setTimeout(() => {
      dispatch(updateProfileSuccess(formValues));
      setEditMode(false);
    }, 1000);
  };

  const handleCancelPress = () => {
    setFormValues(user || {});
    setEditMode(false);
  };

  if (loading && !user) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#2563eb" style={{ marginTop: 40 }} />
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.container}>
        <Text>Loading profile...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title="Profile"
        leftIcon="arrow-left"
      />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={self.profileContainer}>
          <Avatar
            size={80}
            label={user.name}
            initials={true}
          />
          {!editMode ? (
            <TouchableOpacity onPress={handleEditPress} style={styles.editButton}>
              <Text style={styles.editText}>Edit Profile</Text>
            </TouchableOpacity>
          ) : (
            <View style={editor.buttons}>
              <TouchableOpacity onPress={handleSavePress} style={styles.saveButton}>
                <Text style={styles.saveText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleCancelPress} style={styles.cancelButton}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Name Field */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name</Text>
          <Input
            value={formValues.name || ''}
            onChangeText={(text) => setFormValues(prev => ({...prev, name: text}))}
            editable={editMode}
          />
        </View>

        {/* Email Field */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address</Text>
          <Input
            value={formValues.email || ''}
            onChangeText={(text) => setFormValues(prev => ({...prev, email: text}))}
            editable={editMode}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Mobile Field */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Mobile Number</Text>
          <Input
            value={formValues.mobile || ''}
            onChangeText={(text) => setFormValues(prev => ({...prev, mobile: text}))}
            editable={editMode}
            keyboardType="phone-pad"
          />
        </View>

        {/* Gender Field */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Gender</Text>
          <View style={styles.genderSelector}>
            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                options.genderOption,
                formValues.gender === 'male' ? options.selectedGenderOption : options.unselectedGenderOption
              ]}
              onPress={() => setFormValues(prev => ({...prev, gender: 'male'}))}
            >
              <Text style={[
                options.genderText,
                formValues.gender === 'male' ? options.selectedGenderText : options.unselectedGenderText
              ]}>
                Male
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                options.genderOption,
                formValues.gender === 'female' ? options.selectedGenderOption : options.unselectedGenderOption
              ]}
              onPress={() => setFormValues(prev => ({...prev, gender: 'female'}))}
            >
              <Text style={[
                options.genderText,
                formValues.gender === 'female' ? options.selectedGenderText : options.unselectedGenderText
              ]}>
                Female
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                options.genderOption,
                formValues.gender === 'other' ? options.selectedGenderOption : options.unselectedGenderOption
              ]}
              onPress={() => setFormValues(prev => ({...prev, gender: 'other'}))}
            >
              <Text style={[
                options.genderText,
                formValues.gender === 'other' ? options.selectedGenderText : options.unselectedGenderText
              ]}>
                Other
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Address Field */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Address</Text>
          <Input
            value={formValues.address || ''}
            onChangeText={(text) => setFormValues(prev => ({...prev, address: text}))}
            editable={editMode}
          />
        </View>

        {/* City Field */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>City</Text>
          <Input
            value={formValues.city || ''}
            onChangeText={(text) => setFormValues(prev => ({...prev, city: text}))}
            editable={editMode}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    padding: 20,
  },
  profileContainer: {
    alignItems: 'center',
    marginVertical: 24,
  },
  editButton: {
    marginTop: 12,
  },
  editText: {
    color: '#2563eb',
    fontWeight: '500',
    fontSize: 14,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    color: '#2c3e50',
  },
  genderSelector: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 24,
  },
  saveButton: {
    flex: 1,
    marginRight: 8,
  },
  cancelButton: {
    flex: 1,
    marginLeft: 8,
  },
  saveText: {
    color: '#fff',
    fontWeight: '600',
    textAlign: 'center',
  },
  cancelText: {
    color: '#e74c3c',
    fontWeight: '600',
    textAlign: 'center',
  },
});

const options = {
  genderOption: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    marginHorizontal: 4,
  },
  selectedGenderOption: {
    backgroundColor: '#e3f2fd',
    borderColor: '#2563eb',
  },
  unselectedGenderOption: {
    backgroundColor: '#fff',
    borderColor: '#ddd',
  },
  genderText: {
    textAlign: 'center',
    fontSize: 14,
  },
  selectedGenderText: {
    color: '#2563eb',
    fontWeight: '600',
  },
  unselectedGenderText: {
    color: '#666',
  },
};

export default ProfileScreen;
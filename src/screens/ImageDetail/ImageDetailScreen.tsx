// src/screens/ImageDetail/ImageDetailScreen.tsx
import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Modal, ActivityIndicator, PermissionsAndroid, Platform, Alert, StatusBar } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../../redux/slices/favoriteSlice';
import { useRoute, useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ScreenWrapper from '../../components/ScreenWrapper/ScreenWrapper';
import Avatar from '../../components/Avatar/Avatar';

const ImageDetailScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { user } = useSelector((state: any) => state.auth);
  const { favorites } = useSelector((state: any) => state.favorites);
  const [modalVisible, setModalVisible] = useState(false);
  const [saving, setSaving] = useState(false);
  const [sharing, setSharing] = useState(false);
  const insets = useSafeAreaInsets();

  const { id, author, width, height, url, download_url } = route.params?.image || {};

  const isFavorite = !!favorites.find((fav: any) => fav.id === id);

  const toggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(id));
    } else {
      const favoriteItem = {
        id,
        author,
        width,
        height,
        url,
        download_url,
        dateAdded: new Date().toISOString(),
      };
      dispatch(addFavorite(favoriteItem));
    }
  };

  const saveImage = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'Photo App Storage Permission',
            message: 'Photo App needs access to your gallery to save images',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          setSaving(true);
          // In a real app, you would download and save the image here
          // For demo, we'll simulate the save
          setTimeout(() => {
            setSaving(false);
            Alert.alert('Success', 'Image saved to gallery!');
          }, 1500);
        } else {
          Alert.alert('Permission denied', 'You need to grant storage permission to save images');
        }
      } catch (err) {
        console.warn(err);
        Alert.alert('Error', 'Failed to save image');
      }
    } else {
      // iOS - would use CameraRoll or similar
      setSaving(true);
      setTimeout(() => {
        setSaving(false);
        Alert.alert('Success', 'Image saved to gallery!');
      }, 1500);
    }
  };

  const shareImage = () => {
    setSharing(true);
    // In a real app, you would use sharing API
    setTimeout(() => {
      setSharing(false);
      // Would actually share the image
      Alert.alert('Sharing would be implemented here');
    }, 1000);
  };

  if (!id) {
    return (
      <View style={styles.container}>
        <Text>No image data</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2563eb" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Image Details</Text>
        <TouchableOpacity style={{ width: 40, height: 40, justifyContent: 'center', alignItems: 'center' }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Image
          source={{ uri: url }}
          style={styles.image}
          resizeMode="cover"
        />

        <View style={styles.statsContainer}>
          <View style={styles.statsItem}>
            <Text style={styles.statsLabel}>Dimensions</Text>
            <Text style={styles.statsValue}>{width} × {height} px</Text>
          </View>
          <View style={styles.statsItem}>
            <Text style={styles.statsLabel}>File Size</Text>
            <Text style={styles.statsValue}>Loading...</Text>
          </View>
          <View style={styles.statsItem}>
            <Text style={styles.statsLabel}>Format</Text>
            <Text style={styles.statsValue}>JPEG</Text>
          </View>
        </View>

        <View style={styles.authorSection}>
          <Avatar size={40} label={author} initials={true} />
          <Text style={styles.authorText}>{author}</Text>
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity activeOpacity={0.7} onPress={toggleFavorite} style={styles.actionButton}>
            <MaterialCommunityIcons name={isFavorite ? 'heart' : 'heart-outline'} size={24} color={isFavorite ? '#e74c3c' : '#fff'} />
            <Text style={styles.actionText}>Favorite</Text>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7} onPress={saveImage} style={styles.actionButton}>
            <MaterialCommunityIcons name="content-save" size={24} color="#fff" />
            <Text style={styles.actionText}>Save</Text>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7} onPress={shareImage} style={styles.actionButton}>
            <FontAwesome name="share" size={24} color="#fff" />
            <Text style={styles.actionText}>Share</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Save confirmation modal */}
      <Modal visible={saving} transparent={true} animationType="fade">
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <ActivityIndicator size="large" color="#2563eb" />
            <Text style={{ marginTop: 16 }}></Text>
            <Text style={styles.modalText}>Saving image...</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#2563eb',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
  content: {
    padding: 20,
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 8,
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  statsItem: {
    alignItems: 'center',
  },
  statsLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  statsValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  authorSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  authorText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#fff',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
    marginHorizontal: 4,
  },
  actionText: {
    marginTop: 8,
    fontSize: 12,
    color: '#fff',
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    color: '#333',
  },
});

export default ImageDetailScreen;
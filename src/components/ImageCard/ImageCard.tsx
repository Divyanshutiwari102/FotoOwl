// src/components/ImageCard/ImageCard.tsx
import React from 'react';
import { View, Image, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useDispatch } from 'react-redux';
import { addFavorite, removeFavorite } from '../../redux/slices/favoriteSlice';
import Avatar from '../Avatar/Avatar';

interface ImageCardProps {
  image: {
    id: string;
    author: string;
    width: number;
    height: number;
    url: string;
    download_url: string;
  };
  isFavorite?: boolean;
  onPress?: () => void;
}

const ImageCard = ({ image, isFavorite = false, onPress }: ImageCardProps) => {
  const dispatch = useDispatch();

  const toggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(image.id));
    } else {
      const favoriteItem = {
        id: image.id,
        author: image.author,
        width: image.width,
        height: image.height,
        url: image.url,
        download_url: image.download_url,
        dateAdded: new Date().toISOString(),
      };
      dispatch(addFavorite(favoriteItem));
    }
  };

  return (
    <TouchableOpacity
      style={[styles.container, { width: 180, height: 260 }]}
      onPress={onPress}
    >
      <Image
        source={{ uri: image.url }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.footer}>
        <View style={styles.authorContainer}>
          <Avatar
            size={24}
            label={image.author}
            initials={true}
          />
          <Text style={styles.author}>{image.author}</Text>
        </View>
        <TouchableOpacity
          style={styles.favButton}
          onPress={e => {
            e.stopPropagation();
            toggleFavorite();
          }}
        >
          <AntDesign name={isFavorite ? 'heart' : 'hearto'} size={20} color={isFavorite ? '#e74c3c' : '#ccc'} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fff',
    margin: 6,
  },
  image: {
    width: '100%',
    height: 180,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: 'rgba(255,255,255,0.8)',
  },
  authorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  author: {
    fontSize: 12,
    color: '#333',
    marginLeft: 6,
  },
  favButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
});

export default ImageCard;
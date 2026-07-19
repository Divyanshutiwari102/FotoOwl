// src/screens/Favorites/FavoritesScreen.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { removeFavorite } from '../../redux/slices/favoriteSlice';
import Header from '../../components/Header/Header';
import SearchBar from '../../components/SearchBar/SearchBar';
import ImageCard from '../../components/ImageCard/ImageCard';
import EmptyState from '../../components/EmptyState/EmptyState';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ScreenWrapper from '../../components/ScreenWrapper/ScreenWrapper';

const FavoritesScreen = () => {
  const dispatch = useDispatch();
  const { favorites, loading, error } = useSelector((state: any) => state.favorites);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredFavorites, setFilteredFavorites] = useState<any[]>([]);
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Simulate debounce for search
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Filter favorites based on search
  useEffect(() => {
    if (!debouncedSearch) {
      setFilteredFavorites(favorites);
      return;
    }

    const filtered = favorites.filter((item: any) =>
      item.author.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
    setFilteredFavorites(filtered);
  }, [debouncedSearch, favorites]);

  // Load favorites from async storage on mount
  useEffect(() => {
    // In a real app, this would load from async storage
    // For now, we'll assume it's already loaded via redux
  }, []);

  const handleRemoveFavorite = (imageId: string) => {
    dispatch(removeFavorite(imageId));
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    // In a real app, you might refetch from server or async storage
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  const renderItem = ({ item }: { item: any }) => (
    <ImageCard
      image={item}
      isFavorite={true}
      onPress={() => {
        // Navigate to image detail
        // navigation.navigate('ImageDetail', { imageId: item.id });
      }}
    />
  );

  if (loading && favorites.length === 0) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#2563eb" style={{ marginTop: 40 }} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title="My Favorites"
        leftIcon="arrow-left"
        rightIcon="search"
      />
      <View style={styles.searchContainer}>
        <SearchBar
          placeholder="Search favorites..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      {filteredFavorites.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No favorites yet</Text>
          <Text style={styles.emptySubtext}>Start favoriting images to see them here</Text>
        </View>
      ) : (
        <FlatList
          data={filteredFavorites}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor="#2563eb"
            />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  listContent: {
    padding: 16,
  },
  itemSeparator: {
    height: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4a4a4a',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    maxWidth: 280,
  },
});

export default FavoritesScreen;
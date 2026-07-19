// src/screens/Home/HomeScreen.tsx
import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, RefreshControl, StyleSheet, ActivityIndicator, Dimensions } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { fetchImages, setSearchQuery, setFilter } from '../../redux/slices/gallerySlice';
import { useDebounce } from '../../hooks/useDebounce';
import Header from '../../components/Header/Header';
import SearchBar from '../../components/SearchBar/SearchBar';
import ImageCard from '../../components/ImageCard/ImageCard';
import EmptyState from '../../components/EmptyState/EmptyState';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ScreenWrapper from '../../components/ScreenWrapper/ScreenWrapper';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const NUM_COLUMNS = 2;
const ITEM_WIDTH = (SCREEN_WIDTH - 48) / NUM_COLUMNS; // 24 padding each side, 8 between items

const HomeScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { images, loading, error, page, hasMore, searchQuery, filter } = useSelector((state: any) => state.gallery);
  const { favorites } = useSelector((state: any) => state.favorites);
  const [refreshing, setRefreshing] = useState(false);
  const insets = useSafeAreaInsets();

  // Debounce search input
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // Fetch initial data
  useEffect(() => {
    dispatch(fetchImages({ page: 1, searchQuery: '', filter: 'all' }));
  }, [dispatch]);

  // Refetch when search or filter changes
  useEffect(() => {
    if (debouncedSearchQuery !== undefined) {
      dispatch(setSearchQuery(debouncedSearchQuery));
      fetchImages({ page: 1, searchQuery: debouncedSearchQuery, filter });
    }
  }, [debouncedSearchQuery, dispatch, filter]);

  // Handle filter change
  const handleFilterChange = useCallback((selectedFilter: string) => {
    dispatch(setFilter(selectedFilter));
    dispatch(fetchImages({ page: 1, searchQuery, filter: selectedFilter }));
  }, [dispatch, searchQuery]);

  // Handle refresh
  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    dispatch(fetchImages({ page: 1, searchQuery, filter })).finally(() => setRefreshing(false));
  }, [dispatch, searchQuery, filter, setRefreshing]);

  // Handle load more
  const handleLoadMore = useCallback(() => {
    if (!loading && hasMore) {
      dispatch(fetchImages({ page: page + 1, searchQuery, filter }));
    }
  }, [dispatch, hasMore, loading, page, searchQuery, filter]);

  const renderItem = ({ item }: { item: any }) => (
    <ImageCard
      image={item}
      isFavorite={!!favorites.find(fav => fav.id === item.id)}
      onPress={() => {
        navigation.navigate('ImageDetail', { image: item });
      }}
    />
  );

  const renderFooter = () => {
    if (!hasMore) return null;
    if (loading) return <ActivityIndicator size="small" style={{ padding: 16 }} />;
    return null;
  };

  if (loading && images.length === 0) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#2563eb" style={{ marginTop: 40 }} />
      </View>
    );
  }

  if (error && images.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={handleRefresh}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title="Photo Gallery"
        leftIcon="menu"
        rightIcon="notifications"
      />
      <SearchBar
        value={searchQuery}
        onChangeText={(text) => dispatch({ type: 'gallery/setSearchQuery', payload: text })}
      />
      <View style={styles.filterBar}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => handleFilterChange('all')}
          style={[styles.filterButton, filter === 'all' && styles.filterButtonActive]}
        >
          <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => handleFilterChange('a-m')}
          style={[styles.filterButton, filter === 'a-m' && styles.filterButtonActive]}
        >
          <Text style={[styles.filterText, filter === 'a-m' && styles.filterTextActive]}>A-M</Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => handleFilterChange('n-z')}
          style={[styles.filterButton, filter === 'n-z' && styles.filterButtonActive]}
        >
          <Text style={[styles.filterText, filter === 'n-z' && styles.fontTextActive]}>N-Z</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={images}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={NUM_COLUMNS}
        contentContainerStyle={styles.gridContent}
        ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
        ListFooterComponent={renderFooter}
        ListFooterComponentStyle={{ paddingVertical: 16 }}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#2563eb"
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  gridContent: {
    paddingTop: 16,
    paddingHorizontal: 12,
    paddingBottom: 100,
  },
  itemSeparator: {
    width: 8,
  },
  filterBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  filterButtonActive: {
    backgroundColor: '#e3f2fd',
  },
  filterText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
  },
  filterTextActive: {
    color: '#2563eb',
    fontWeight: '600',
  },
  errorText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#e74c3c',
    fontSize: 16,
  },
  retryButton: {
    marginTop: 16,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: '#2563eb',
    borderRadius: 4,
    alignItems: 'center',
  },
  retryText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default HomeScreen;
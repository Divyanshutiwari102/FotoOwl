// src_temp/src/redux/slices/favoriteSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../store';

export interface FavoriteImage {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
  dateAdded: string;
}

export interface FavoritesState {
  favorites: FavoriteImage[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
}

const initialState: FavoritesState = {
  favorites: [],
  loading: false,
  error: null,
  searchQuery: '',
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<FavoriteImage>) => {
      // Avoid duplicates
      const exists = state.favorites.some(fav => fav.id === action.payload.id);
      if (!exists) {
        state.favorites.push(action.payload);
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.favorites = state.favorites.filter(fav => fav.id !== action.payload);
    },
    setFavorites: (state, action: PayloadAction<FavoriteImage[]>) => {
      state.favorites = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    clearFavorites: (state) => {
      state.favorites = [];
    },
  },
});

export const {
  addFavorite,
  removeFavorite,
  setFavorites,
  setLoading,
  setError,
  setSearchQuery,
  clearFavorites,
} = favoritesSlice.actions;

export default favoritesSlice.reducer;
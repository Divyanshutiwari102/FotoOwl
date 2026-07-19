// src/types/index.ts
export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  gender: 'male' | 'female' | 'other';
  address: string;
  city: string;
}

export interface Image {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

export interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface GalleryState {
  images: Image[];
  loading: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
  searchQuery: string;
  filter: 'all' | 'a-m' | 'n-z';
}

export interface FavoritesState {
  favorites: Image[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
}

export interface ProfileState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

export default {
  User,
  Image,
  AuthState,
  GalleryState,
  FavoritesState,
  ProfileState
};
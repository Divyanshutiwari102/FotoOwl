// src_temp/src/redux/slices/gallerySlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../../services/api';
import { RootState } from '../store';

export interface Image {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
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

const initialState: GalleryState = {
  images: [],
  loading: false,
  error: null,
  page: 1,
  hasMore: true,
  searchQuery: '',
  filter: 'all',
};

// Async thunk to fetch images from Picsum API
export const fetchImages = createAsyncThunk(
  'gallery/fetchImages',
  async (
    { page, searchQuery, filter }: { page: number; searchQuery: string; filter: 'all' | 'a-m' | 'n-z' },
    { rejectWithValue }
  ) => {
    try {
      // Build query parameters
      let url = `/list?page=${page}&limit=${100}`; // We'll use a limit of 100 per page
      // Note: Picsum API does not support search by author directly.
      // We'll fetch all and filter client-side.
      const response = await api.get(url);
      // The API returns an array of images
      let data = response.data as Image[];
      // Apply filter if needed
      if (filter === 'a-m') {
        data = data.filter(img => {
          const firstChar = img.author.charAt(0).toLowerCase();
          return firstChar >= 'a' && firstChar <= 'm';
        });
      } else if (filter === 'n-z') {
        data = data.filter(img => {
          const firstChar = img.author.charAt(0).toLowerCase();
          return firstChar >= 'n' && firstChar <= 'z';
        });
      }
      // Apply search query (case-insensitive) on author
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        data = data.filter(img => img.author.toLowerCase().includes(query));
      }
      return { images: data, page };
    } catch (err: any) {
      return rejectWithValue(err.response?.data ?? err.message);
    }
  }
);

const gallerySlice = createSlice({
  name: 'gallery',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setFilter: (state, action: PayloadAction<'all' | 'a-m' | 'n-z'>) => {
      state.filter = action.payload;
    },
    clearGallery: (state) => {
      state.images = [];
      state.page = 1;
      state.hasMore = true;
    },
    // toggleFavorite is handled in favoritesSlice
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchImages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchImages.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.page === 1) {
          state.images = action.payload.images;
        } else {
          state.images = [...state.images, ...action.payload.images];
        }
        state.page = action.payload.page;
        state.hasMore = action.payload.images.length === 100; // assuming limit 100
      })
      .addCase(fetchImages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSearchQuery, setFilter, clearGallery } = gallerySlice.actions;

export default gallerySlice.reducer;
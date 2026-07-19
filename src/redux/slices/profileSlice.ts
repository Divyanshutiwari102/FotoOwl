// src_temp/src/redux/slices/profileSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../store';

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  gender: 'male' | 'female' | 'other';
  address: string;
  city: string;
}

export interface ProfileState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: ProfileState = {
  user: null,
  loading: false,
  error: null,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    updateProfileStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    updateProfileSuccess: (state, action: PayloadAction<Partial<ProfileState>>) => {
      state.loading = false;
      Object.assign(state, action.payload);
    },
    updateProfileFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    loadProfile: (state, action: PayloadAction<ProfileState>) => {
      state.user = action.payload.user;
      state.loading = false;
      state.error = null;
    },
    clearProfile: (state) => {
      state.user = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  updateProfileStart,
  updateProfileSuccess,
  updateProfileFailure,
  loadProfile,
  clearProfile,
} = profileSlice.actions;

export default profileSlice.reducer;
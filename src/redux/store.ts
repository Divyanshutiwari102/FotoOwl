// src/redux/store.ts

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import type { AnyAction } from 'redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import authReducer from './slices/authSlice';
import galleryReducer from './slices/gallerySlice';
import favoriteReducer from './slices/favoriteSlice';
import profileReducer from './slices/profileSlice';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['auth', 'favorites', 'profile'],
};

const combinedReducer = combineReducers({
  auth: authReducer,
  gallery: galleryReducer,
  favorites: favoriteReducer,
  profile: profileReducer,
});

export type RootReducerState = ReturnType<typeof combinedReducer>;

const rootReducer = (
  state: RootReducerState | undefined,
  action: AnyAction,
): RootReducerState => {
  if (action.type === 'auth/logout') {
    void AsyncStorage.removeItem('persist:root');
    state = undefined;
  }

  return combinedReducer(state, action);
};

const persistedReducer = persistReducer<RootReducerState, AnyAction>(
  persistConfig,
  rootReducer,
);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          FLUSH,
          REHYDRATE,
          PAUSE,
          PERSIST,
          PURGE,
          REGISTER,
        ],
      },
    }),
});

export const persister = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
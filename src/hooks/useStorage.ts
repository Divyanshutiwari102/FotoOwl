// src/hooks/useStorage.ts
import { useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants';

export const useStorage = () => {
  const [loading, setLoading] = useState(false);

  const getItem = useCallback(async (key: keyof typeof STORAGE_KEYS) => {
    setLoading(true);
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEYS[key]);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.warn('Failed to get item from storage:', error);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const setItem = useCallback(async (key: keyof typeof STORAGE_KEYS, value: any) => {
    setLoading(true);
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(STORAGE_KEYS[key], jsonValue);
      return true;
    } catch (error) {
      console.warn('Failed to set item in storage:', error);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const removeItem = useCallback(async (key: keyof typeof STORAGE_KEYS) => {
    setLoading(true);
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS[key]);
      return true;
    } catch (error) {
      console.warn('Failed to remove item from storage:', error);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const clear = useCallback(async () => {
    setLoading(true);
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      console.warn('Failed to clear storage:', error);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return { getItem, setItem, removeItem, clear, loading };
};
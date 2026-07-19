// src/constants/index.ts
export const API_URL = 'https://picsum.photos/v2';

export const STORAGE_KEYS = {
  USER: '@user',
  SESSION: '@session',
  FAVORITES: '@favorites',
  PROFILE: '@profile'
};

export const PAGE_LIMIT = 50;

export const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' }
];

export const FILTER_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'a-m', label: 'A-M' },
  { value: 'n-z', label: 'N-Z' }
];

export default {
  API_URL,
  STORAGE_KEYS,
  PAGE_LIMIT,
  GENDER_OPTIONS,
  FILTER_OPTIONS
};
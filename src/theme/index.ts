// src/theme/index.ts
export const Colors = {
  primary: '#2563eb', // blue-600
  secondary: '#64748b', // slate-500
  success: '#10b981', // emerald-500
  danger: '#ef4444', // red-500
  warning: '#f59e0b', // amber-500
  info: '#3b82f6', // blue-500
  light: '#f8fafc', // slate-50
  dark: '#1e293b', // slate-800
  white: '#ffffff',
  black: '#000000',
  gray: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a'
  }
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24
};

export const Radius = {
  sm: 4,
  md: 6,
  lg: 8,
  pill: 999
};

export const Typography = {
  defaultButton: {
    backgroundColor: Colors.primary,
  }
};

export default {
  Colors,
  Spacing,
  Radius,
  Typography
};
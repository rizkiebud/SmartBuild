import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../styles/GlobalStyles';

// Light Theme
export const LightTheme = {
  colors: {
    primary: Colors.primary,
    primaryDark: Colors.primaryDark,
    primaryLight: Colors.primaryLight,
    secondary: Colors.secondary,
    background: Colors.background,
    surface: Colors.surface,
    text: Colors.textPrimary,
    textSecondary: Colors.textSecondary,
    textHint: Colors.textHint,
    border: Colors.border,
    success: Colors.success,
    warning: Colors.warning,
    error: Colors.error,
    info: Colors.info,
  },
  typography: Typography,
  spacing: Spacing,
  borderRadius: BorderRadius,
  shadows: Shadows,
};

// Dark Theme
export const DarkTheme = {
  colors: {
    primary: '#4FC3F7',
    primaryDark: '#29B6F6',
    primaryLight: '#81D4FA',
    secondary: '#FFB74D',
    background: '#121212',
    surface: '#1E1E1E',
    text: '#FFFFFF',
    textSecondary: '#B3B3B3',
    textHint: '#666666',
    border: '#333333',
    success: '#66BB6A',
    warning: '#FFB74D',
    error: '#EF5350',
    info: '#42A5F5',
  },
  typography: Typography,
  spacing: Spacing,
  borderRadius: BorderRadius,
  shadows: {
    ...Shadows,
    // Adjust shadows for dark theme
    sm: {
      ...Shadows.sm,
      shadowColor: '#000000',
      elevation: 3,
    },
    md: {
      ...Shadows.md,
      shadowColor: '#000000',
      elevation: 6,
    },
    lg: {
      ...Shadows.lg,
      shadowColor: '#000000',
      elevation: 12,
    },
    xl: {
      ...Shadows.xl,
      shadowColor: '#000000',
      elevation: 20,
    },
  },
};

// Theme context helper
export const getThemeStyles = (isDark = false) => {
  return isDark ? DarkTheme : LightTheme;
};

// Status bar configuration
export const StatusBarConfig = {
  light: {
    barStyle: 'dark-content',
    backgroundColor: Colors.surface,
  },
  dark: {
    barStyle: 'light-content',
    backgroundColor: '#1E1E1E',
  },
};

// Animation configurations
export const AnimationConfig = {
  timing: {
    fast: 200,
    normal: 300,
    slow: 500,
  },
  easing: {
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
};

// Responsive breakpoints
export const Breakpoints = {
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
};

export default {
  LightTheme,
  DarkTheme,
  getThemeStyles,
  StatusBarConfig,
  AnimationConfig,
  Breakpoints,
};
export const Colors = {
  // Core palette
  background: '#F7F5F0',
  surface: '#FDFBF7',
  primary: '#4F7C59',
  primaryLight: '#6B9B76',
  primaryDark: '#3D6147',
  accent: '#D4A947',
  accentLight: '#E0BE6F',
  secondary: '#8A6A58',
  secondaryLight: '#A68978',

  // Text
  textDark: '#2B2A28',
  textMedium: '#5C5A57',
  textLight: '#8E8B87',
  textOnPrimary: '#FFFFFF',

  // Status
  success: '#5FAE6C',
  warning: '#E09B45',
  error: '#C96254',

  // UI
  border: '#E8E4DD',
  borderLight: '#F0ECE6',
  shadow: 'rgba(43, 42, 40, 0.08)',
  overlay: 'rgba(43, 42, 40, 0.5)',

  // Tab bar
  tabActive: '#4F7C59',
  tabInactive: '#8E8B87',
  tabBarBackground: '#FFFFFF',
} as const;

export type ColorName = keyof typeof Colors;

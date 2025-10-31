/**
 * Theme constants matching the client frontend design system
 * Colors are defined using oklch color space for consistency with the web app
 */

import { Platform } from 'react-native';

// Convert oklch to RGB for React Native
// Web: oklch(0.205 0.015 264) -> Primary dark blue/gray
// Web: oklch(0.45 0.15 180) -> Accent teal
export const Colors = {
  light: {
    // Main colors
    text: '#2C2F33',          // Primary text (oklch 0.205 0.015 264)
    background: '#FAFAFA',    // Background (oklch 0.985 0.002 264) - gray-50
    foreground: '#2C2F33',
    
    // Primary colors
    primary: '#2C2F33',       // Primary dark (oklch 0.205 0.015 264)
    primaryForeground: '#FAFAFA',
    tint: '#2C2F33',          // Primary tint for active states
    
    // Accent colors (teal/cyan)
    accent: '#14B8A6',        // Accent teal (oklch 0.45 0.15 180)
    accentForeground: '#FFFFFF',
    
    // Card colors
    card: '#FFFFFF',          // White cards (oklch 1 0 0)
    cardForeground: '#2C2F33',
    
    // Muted colors
    muted: '#F3F4F6',         // Muted background (oklch 0.97 0.002 264)
    mutedForeground: '#6B7280', // Muted text (oklch 0.556 0.01 264)
    
    // Secondary
    secondary: '#F3F4F6',     // Secondary bg
    secondaryForeground: '#2C2F33',
    
    // Border and input
    border: '#E5E7EB',        // Border (oklch 0.922 0.002 264) - gray-200
    input: '#E5E7EB',
    ring: '#9CA3AF',          // Focus ring (oklch 0.708 0.01 264)
    
    // Icon colors
    icon: '#6B7280',          // Default icon gray
    tabIconDefault: '#9CA3AF',
    tabIconSelected: '#14B8A6', // Accent for selected tab
    
    // Status colors
    destructive: '#EF4444',   // Red (oklch 0.577 0.245 27.325)
    destructiveForeground: '#FFFFFF',
    success: '#10B981',       // Green
    successForeground: '#FFFFFF',
    warning: '#F59E0B',       // Yellow
    warningForeground: '#FFFFFF',
  },
  dark: {
    // Main colors  
    text: '#FAFAFA',          // Light text for dark mode
    background: '#1F2937',    // Dark background (oklch 0.145 0.015 264)
    foreground: '#FAFAFA',
    
    // Primary colors
    primary: '#FAFAFA',
    primaryForeground: '#1F2937',
    tint: '#14B8A6',          // Accent teal for dark mode tint
    
    // Accent colors
    accent: '#14B8A6',        // Keep accent teal
    accentForeground: '#FFFFFF',
    
    // Card colors
    card: '#374151',          // Dark card (oklch 0.18 0.015 264)
    cardForeground: '#FAFAFA',
    
    // Muted colors
    muted: '#4B5563',         // Muted in dark
    mutedForeground: '#D1D5DB',
    
    // Secondary
    secondary: '#4B5563',
    secondaryForeground: '#FAFAFA',
    
    // Border and input
    border: '#4B5563',
    input: '#4B5563',
    ring: '#6B7280',
    
    // Icon colors
    icon: '#D1D5DB',
    tabIconDefault: '#9CA3AF',
    tabIconSelected: '#14B8A6',
    
    // Status colors
    destructive: '#EF4444',
    destructiveForeground: '#FFFFFF',
    success: '#10B981',
    successForeground: '#FFFFFF',
    warning: '#F59E0B',
    warningForeground: '#FFFFFF',
  },
};

// Font configuration matching the web app (Geist font family)
export const Fonts = Platform.select({
  ios: {
    sans: 'System',
    serif: 'Georgia',
    rounded: 'System',
    mono: 'Courier New',
  },
  android: {
    sans: 'Roboto',
    serif: 'serif',
    rounded: 'sans-serif',
    mono: 'monospace',
  },
  default: {
    sans: 'system',
    serif: 'serif',
    rounded: 'sans-serif',
    mono: 'monospace',
  },
  web: {
    sans: "Geist, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', sans-serif",
    mono: "Geist Mono, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

// Spacing and sizing constants matching Tailwind's design system
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
};

// Border radius matching the web (--radius: 0.75rem = 12px)
export const BorderRadius = {
  sm: 8,    // calc(var(--radius) - 4px)
  md: 10,   // calc(var(--radius) - 2px)
  lg: 12,   // var(--radius)
  xl: 16,   // calc(var(--radius) + 4px)
  full: 9999,
};

// Shadow presets matching the web design
export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};

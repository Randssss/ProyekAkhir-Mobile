import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MD3DarkTheme, MD3LightTheme, PaperProvider } from 'react-native-paper';

export type ThemeMode = 'light' | 'dark';

export type AppColors = {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  cardBg: string;
  error: string;
  onPrimary: string;
  tabBar: string;
  tabBarBorder: string;
  mutedSurface: string;
  overlay: string;
};

export const lightColors: AppColors = {
  primary: '#1A56DB',
  secondary: '#0E9F6E',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  border: '#E5E7EB',
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  accent: '#7C3AED',
  cardBg: '#FFFFFF',
  error: '#E02424',
  onPrimary: '#FFFFFF',
  tabBar: '#FFFFFF',
  tabBarBorder: '#E5E7EB',
  mutedSurface: '#F3F4F6',
  overlay: 'rgba(15, 23, 42, 0.18)',
};

export const darkColors: AppColors = {
  primary: '#60A5FA',
  secondary: '#34D399',
  background: '#0F172A',
  surface: '#111827',
  border: '#243041',
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  accent: '#A78BFA',
  cardBg: '#111827',
  error: '#F87171',
  onPrimary: '#08111F',
  tabBar: '#111827',
  tabBarBorder: '#243041',
  mutedSurface: '#1F2937',
  overlay: 'rgba(2, 6, 23, 0.32)',
};

const createPaperTheme = (mode: ThemeMode) => {
  const colors = mode === 'dark' ? darkColors : lightColors;
  const baseTheme = mode === 'dark' ? MD3DarkTheme : MD3LightTheme;

  return {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: colors.primary,
      secondary: colors.secondary,
      background: colors.background,
      surface: colors.surface,
      error: colors.error,
      onPrimary: colors.onPrimary,
      onSurface: colors.textPrimary,
      onBackground: colors.textPrimary,
      outline: colors.border,
    },
  };
};

export const AppTheme = createPaperTheme('light');
export const DarkAppTheme = createPaperTheme('dark');

type ThemeContextValue = {
  mode: ThemeMode;
  isDark: boolean;
  colors: AppColors;
  paperTheme: typeof AppTheme;
  ready: boolean;
  toggleTheme: () => Promise<void>;
  setThemeMode: (mode: ThemeMode) => Promise<void>;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const STORAGE_KEY = 'theme-mode';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    const loadTheme = async () => {
      try {
        const savedMode = await AsyncStorage.getItem(STORAGE_KEY);
        if (mounted && (savedMode === 'light' || savedMode === 'dark')) {
          setMode(savedMode);
        }
      } finally {
        if (mounted) {
          setReady(true);
        }
      }
    };

    loadTheme();

    return () => {
      mounted = false;
    };
  }, []);

  const persistMode = async (nextMode: ThemeMode) => {
    setMode(nextMode);
    await AsyncStorage.setItem(STORAGE_KEY, nextMode);
  };

  const value: ThemeContextValue = {
    mode,
    isDark: mode === 'dark',
    colors: mode === 'dark' ? darkColors : lightColors,
    paperTheme: mode === 'dark' ? DarkAppTheme : AppTheme,
    ready,
    toggleTheme: () => persistMode(mode === 'dark' ? 'light' : 'dark'),
    setThemeMode: persistMode,
  };

  if (!ready) {
    return null;
  }

  return (
    <ThemeContext.Provider value={value}>
      <PaperProvider theme={value.paperTheme}>{children}</PaperProvider>
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within ThemeProvider');
  }
  return context;
}

export const Colors = lightColors;

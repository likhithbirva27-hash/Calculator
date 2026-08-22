import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { palette, categoryPalette, ThemeColors } from './palette';
import { typeScale, fontFamily } from './typography';
import { spacing, radius } from './spacing';
import { useStore } from '../store/useStore';

export type Theme = {
  isDark: boolean;
  colors: ThemeColors;
  categoryColors: typeof categoryPalette;
  type: typeof typeScale;
  font: typeof fontFamily;
  space: typeof spacing;
  radius: typeof radius;
};

const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const themeMode = useStore((s) => s.themeMode);

  const theme = useMemo<Theme>(() => {
    const isDark = themeMode === 'system' ? systemScheme === 'dark' : themeMode === 'dark';
    return {
      isDark,
      colors: isDark ? palette.dark : palette.light,
      categoryColors: categoryPalette,
      type: typeScale,
      font: fontFamily,
      space: spacing,
      radius,
    };
  }, [themeMode, systemScheme]);

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

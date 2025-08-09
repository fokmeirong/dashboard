"use client";

import * as React from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import getTheme from '@/theme/theme';
import type { PaletteMode } from '@mui/material';

type ColorModeContextValue = { mode: PaletteMode; toggleColorMode: () => void };
export const ColorModeContext = React.createContext<ColorModeContextValue>({ mode: 'light', toggleColorMode: () => {} });

const STORAGE_KEY = 'mui-mode';

export default function Providers({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = React.useState<PaletteMode>('light');

  React.useEffect(() => {
    const saved = (typeof window !== 'undefined' && (localStorage.getItem(STORAGE_KEY) as PaletteMode)) || 'light';
    setMode(saved);
  }, []);

  const toggleColorMode = React.useCallback(() => {
    setMode(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      if (typeof window !== 'undefined') localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  const theme = React.useMemo(() => getTheme(mode), [mode]);

  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ColorModeContext.Provider value={{ mode, toggleColorMode }}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </ColorModeContext.Provider>
    </AppRouterCacheProvider>
  );
}

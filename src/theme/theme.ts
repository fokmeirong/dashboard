import { createTheme, PaletteMode } from '@mui/material/styles';

const getTheme = (mode: PaletteMode) =>
  createTheme({
    cssVariables: true,
    palette: {
      mode,
      primary: {
        main: '#2563eb',
        light: '#60a5fa',
        dark: '#1d4ed8',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#9333ea',
        light: '#a78bfa',
        dark: '#7e22ce',
        contrastText: '#ffffff',
      },
      success: { main: '#16a34a' },
      warning: { main: '#f59e0b' },
      error: { main: '#ef4444' },
      info: { main: '#0ea5e9' },
      background: mode === 'light'
        ? { default: '#f8fafc', paper: '#ffffff' }
        : { default: '#0b1220', paper: '#0f172a' },
      text: mode === 'light'
        ? { primary: '#0f172a', secondary: '#475569' }
        : { primary: '#e2e8f0', secondary: '#94a3b8' },
    },
    shape: { borderRadius: 10 },
    typography: {
      fontFamily: [
        'Inter', 'system-ui', '-apple-system', 'Noto Sans TC', 'PingFang TC',
        'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'Apple Color Emoji', 'Segoe UI Emoji',
      ].join(','),
      h1: { fontWeight: 700 },
      h2: { fontWeight: 700 },
      h3: { fontWeight: 600 },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
      MuiCssBaseline: { styleOverrides: { body: { backgroundColor: mode === 'light' ? '#f8fafc' : '#0b1220' } } },
      MuiButton: {
        defaultProps: { disableElevation: true, variant: 'contained', size: 'medium' },
        styleOverrides: { root: { borderRadius: 10 } },
      },
      MuiTextField: { defaultProps: { size: 'medium' } },
      MuiPaper: { styleOverrides: { rounded: { borderRadius: 10 } } },
    },
  });

export default getTheme;

import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface PaletteColor {
    mainsoft?: string;
    dangersoft?: string;
  }
  interface SimplePaletteColorOptions {
    mainsoft?: string;
    dangersoft?: string;
  }
}

export const theme = createTheme({
  typography: {
    fontFamily:
      'Plus Jakarta Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  palette: {
    primary: {
      main: '#0b6e4f',
      mainsoft: '#e4f3ec',

      dangersoft: '#fef0ee',
    },
    background: {
      default: '#f4f7f6',
    },
  },
});

export default theme;

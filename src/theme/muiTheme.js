import { createTheme } from '@mui/material/styles';

// Keep these colours in sync with the variables in index.css.
export const muiTheme = createTheme({
  breakpoints: {
    // Same breakpoints as Tailwind, so both tools change layout together.
    values: { xs: 0, sm: 640, md: 768, lg: 1024, xl: 1280 },
  },
  palette: {
    mode: 'dark',
    primary: { main: '#8ab4f8' },
    background: { default: '#212529', paper: '#303134' },
    text: { primary: '#e8eaed', secondary: '#9aa0a6' },
    divider: '#3c4043',
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: "'Google Sans Display', Roboto, 'Helvetica Neue', Arial, sans-serif",
    button: { textTransform: 'none', fontWeight: 500 },
  },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999 },
        // Tailwind's reset clears button backgrounds, so this needs extra specificity.
        contained: {
          '&&': { backgroundColor: '#8ab4f8', color: '#202124' },
          '&&:hover': { backgroundColor: '#aecbfa' },
        },
      },
    },
  },
});

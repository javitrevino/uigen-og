'use client';
import { ThemeProvider } from '@mui/material/styles';
import { UserProvider } from '../context/UserContext';
import theme from '../theme/theme';

export function Providers({ children }) {
  return (
    <ThemeProvider theme={theme}>
      <UserProvider>
        {children}
      </UserProvider>
    </ThemeProvider>
  );
}
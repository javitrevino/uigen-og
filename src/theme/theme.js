import { createTheme } from '@mui/material/styles';
import { Inter } from '@next/font/google';

const inter = Inter({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
});

const theme = createTheme({
  typography: {
    fontFamily: inter.style.fontFamily,
  },
  palette: {
    primary: {
      main: '#B1F26F',
      
    },
    secondary: {
      main: '#9B6FF2',
    
    },
    tertiary: {
      main: '#F2EB6F',
     
    },
    quaternary: {
      main: '#4ECDC4',
      
    }
  },
  components: {
    MMuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 700,

        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: '#1e1e1e',
          color: 'white',
          border: '1px solid #333',
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: '#333',
          },
          color: 'white',
          fontWeight: 700,
        },
      },}
}
});

export default theme;
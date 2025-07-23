import {createTheme} from '@mui/material';
import './darkThemeStyle.css';

const Theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'capitalize',
          padding: '5px 8px',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          input: {
            color: '#c2afe9',
          },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(70, 70, 70, 1)',
          },
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          fontSize: '0.65rem',
        },
      },
    },
  },
  palette: {
    mode: 'dark',
    primary: {
      main: '#754ccd',
      light: '#c2afe9',
      dark: '#47288c',
      contrastText: '#f0f0f0',
    },
    secondary: {
      main: '#bb449d',
      light: '#e4b4d8',
      dark: '#853070',
      contrastText: '#f0f0f0',
    },
    info: {
      main: '#00bfff',
      light: '#33ccff',
      dark: '#0099cc',
      contrastText: '#141414',
    },
    success: {
      main: '#00ff5e',
      light: '#4dff8e',
      dark: '#00cc4b',
      contrastText: '#141414',
    },
    warning: {
      main: '#ffd900',
      light: '#ffe866',
      dark: '#ccad00',
      contrastText: '#141414',
    },
    error: {
      main: '#ff0000',
      light: '#ff4d4d',
      dark: '#800000',
      contrastText: '#141414',
    },
    divider: '#4d4d4d',
    background: {
      default: 'rgb(37, 37, 37)',
      alternate: '#2e2e2e',
      paper: 'rgba(0, 0, 0, 1)',
    },
    action: {
      active: 'rgba(0, 0, 0, 1)',
      hover: 'rgb(37,37,37)',
      hoverOpacity: 0.04,
      selected: 'rgba(0, 0, 0, 1)',
      selectedOpacity: 0.8,
      disabled: 'rgba(179, 179, 179, 0.4)',
      disabledBackground: 'rgba(200, 200, 200, 0.3 )',
      disabledOpacity: 0.38,
      focus: 'rgba(249, 5, 5, 0.12)',
      focusOpacity: 0.12,
      activatedOpacity: 0.12,
    },
  },
  shape: {
    borderRadius: 8,
  },
  shadows: [
    'none',
    '0px 2px 1px -1px rgba(220, 156, 254,0.2),0px 1px 1px 0px rgba(220, 156, 254,0.14),0px 1px 3px 0px rgba(220, 156, 254,0.12)',
    '0px 3px 1px -2px rgba(220, 156, 254,0.2),0px 2px 2px 0px rgba(220, 156, 254,0.14),0px 1px 5px 0px rgba(220, 156, 254,0.12)',
    '0px 3px 3px -2px rgba(220, 156, 254,0.2),0px 3px 4px 0px rgba(220, 156, 254,0.14),0px 1px 8px 0px rgba(220, 156, 254,0.12)',
    '0px 2px 4px -1px rgba(220, 156, 254,0.2),0px 4px 5px 0px rgba(220, 156, 254,0.14),0px 1px 10px 0px rgba(220, 156, 254,0.12)',
    '0px 3px 5px -1px rgba(220, 156, 254,0.2),0px 5px 8px 0px rgba(220, 156, 254,0.14),0px 1px 14px 0px rgba(220, 156, 254,0.12)',
    '0px 3px 5px -1px rgba(220, 156, 254,0.2),0px 6px 10px 0px rgba(220, 156, 254,0.14),0px 1px 18px 0px rgba(220, 156, 254,0.12)',
    '0px 4px 5px -2px rgba(220, 156, 254,0.2),0px 7px 10px 1px rgba(220, 156, 254,0.14),0px 2px 16px 1px rgba(0,0,0,0.12)',
    '0px 5px 5px -3px rgba(220, 156, 254,0.2),0px 8px 10px 1px rgba(220, 156, 254,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)',
    '0px 5px 6px -3px rgba(220, 156, 254,0.2),0px 9px 12px 1px rgba(220, 156, 254,0.14),0px 3px 16px 2px rgba(0,0,0,0.12)',
    '0px 6px 6px -3px rgba(220, 156, 254,0.2),0px 10px 14px 1px rgba(220, 156, 254,0.14),0px 4px 18px 3px rgba(220, 156, 254,0.12)',
    '0px 6px 7px -4px rgba(220, 156, 254,0.2),0px 11px 15px 1px rgba(220, 156, 254,0.14),0px 4px 20px 3px rgba(220, 156, 254,0.12)',
    '0px 7px 8px -4px rgba(220, 156, 254,0.2),0px 12px 17px 2px rgba(220, 156, 254,0.14),0px 5px 22px 4px rgba(220, 156, 254,0.12)',
    '0px 7px 8px -4px rgba(220, 156, 254,0.2),0px 13px 19px 2px rgba(220, 156, 254,0.14),0px 5px 24px 4px rgba(0,0,0,0.12)',
    '0px 7px 9px -4px rgba(220, 156, 254,0.2),0px 14px 21px 2px rgba(220, 156, 254,0.14),0px 5px 26px 4px rgba(0,0,0,0.12)',
    '0px 8px 9px -5px rgba(220, 156, 254,0.2),0px 15px 22px 2px rgba(220, 156, 254,0.14),0px 6px 28px 5px rgba(0,0,0,0.12)',
    '0px 8px 10px -5px rgba(220, 156, 254,0.2),0px 16px 24px 2px rgba(220, 156, 254,0.14),0px 6px 30px 5px rgba(0,0,0,0.12)',
    '0px 8px 11px -5px rgba(220, 156, 254,0.2),0px 17px 26px 2px rgba(220, 156, 254,0.14),0px 6px 32px 5px rgba(0,0,0,0.12)',
    '0px 9px 11px -5px rgba(220, 156, 254,0.2),0px 18px 28px 2px rgba(220, 156, 254,0.14),0px 7px 34px 6px rgba(0,0,0,0.12)',
    '0px 9px 12px -6px rgba(220, 156, 254,0.2),0px 19px 29px 2px rgba(220, 156, 254,0.14),0px 7px 36px 6px rgba(0,0,0,0.12)',
    '0px 10px 13px -6px rgba(220, 156, 254,0.2),0px 20px 31px 3px rgba(220, 156, 254,0.14),0px 8px 38px 7px rgba(0,0,0,0.12)',
    '0px 10px 13px -6px rgba(220, 156, 254,0.2),0px 21px 33px 3px rgba(220, 156, 254,0.14),0px 8px 40px 7px rgba(0,0,0,0.12)',
    '0px 10px 14px -6px rgba(220, 156, 254,0.2),0px 22px 35px 3px rgba(220, 156, 254,0.14),0px 8px 42px 7px rgba(0,0,0,0.12)',
    '0px 11px 14px -7px rgba(0,0,0,0.2),0px 23px 36px 3px rgba(0,0,0,0.14),0px 9px 44px 8px rgba(0,0,0,0.12)',
    '0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)',
  ],
  typography: {
    htmlFontSize: 14,
    fontFamily: 'Open Sans, Helvetica, Arial, sans-serif',
    fontSize: 14,
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 700,
    allVariants: {
      color: '#f1daeb',
    },
    h1: {
      fontFamily: 'Open Sans, Helvetica, Arial, sans-serif',
      fontWeight: 700,
      fontSize: '3.5rem',
      lineHeight: 1.5,
      textTransform: 'capitalize',
    },
    h2: {
      fontFamily: 'Open Sans, Helvetica, Arial, sans-serif',
      fontWeight: 700,
      fontSize: '3.1rem',
      lineHeight: 1.5,
      textTransform: 'capitalize',
    },
    h3: {
      fontFamily: 'Open Sans, Helvetica, Arial, sans-serif',
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.5,
      textTransform: 'capitalize',
    },
    h4: {
      fontFamily: 'Open Sans, Helvetica, Arial, sans-serif',
      fontWeight: 700,
      fontSize: '2.1rem',
      lineHeight: 1.5,
      textTransform: 'capitalize',
    },
    h5: {
      fontFamily: 'Open Sans, Helvetica, Arial, sans-serif',
      fontWeight: 500,
      fontSize: '1.5rem',
      lineHeight: 1.5,
      textTransform: 'capitalize',
    },
    h6: {
      fontFamily: 'Open Sans, Helvetica, Arial, sans-serif',
      fontWeight: 500,
      fontSize: '1.2rem',
      lineHeight: 1.5,
      textTransform: 'capitalize',
    },
    subtitle1: {
      fontFamily: 'Open Sans, Helvetica, Arial, sans-serif',
      fontWeight: 700,
      fontSize: '1.5rem',
      lineHeight: 1.1,
    },
    subtitle2: {
      fontFamily: 'Open Sans, Helvetica, Arial, sans-serif',
      fontWeight: 700,
      fontSize: '1.1rem',
      lineHeight: 1.1,
    },
    body1: {
      fontFamily: 'Open Sans, Helvetica, Arial, sans-serif',
      fontWeight: 400,
      fontSize: '0.7rem',
      lineHeight: 1.5,
    },
    body2: {
      fontFamily: 'Open Sans, Helvetica, Arial, sans-serif',
      fontWeight: 300,
      fontSize: '0.7rem',
      lineHeight: 1.1,
    },
    button: {
      fontFamily: 'Open Sans, Helvetica, Arial, sans-serif',
      fontWeight: 500,
      fontSize: '0.8rem',
      lineHeight: 1.5,
    },
  },
  breakpoints: {
    values: {
      // max screen size
      xs: 0,
      sm: 786,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
});

export default Theme;

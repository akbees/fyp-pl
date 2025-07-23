import {ThemeProvider} from '@mui/material';
import Theme from './theme/MUICustomTheme';
import LoaderProvider from './service/LoaderProvider';
import AuthProvider from './service/AuthProvider';
import Router from './router/Router';

function App() {
  return (
    <>
      <LoaderProvider>
        <AuthProvider>
          <ThemeProvider theme={Theme}>
            <Router />
          </ThemeProvider>
        </AuthProvider>
      </LoaderProvider>
    </>
  );
}

export default App;

import { ThemeProvider } from "@mui/material";
import Theme from "./theme/MUICustomTheme";
import LoaderProvider from "./service/LoaderProvider";
import AuthProvider from "./service/AuthProvider";
import Router from "./router/Router";

function App() {
  return (
    <>
      <LoaderProvider>
        <ThemeProvider theme={Theme}>
          <AuthProvider>
            <Router />
          </AuthProvider>
        </ThemeProvider>
      </LoaderProvider>
    </>
  );
}

export default App;

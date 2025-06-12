import { ThemeProvider } from "@mui/material";
import Theme from "./theme/MUICustomTheme";
import LoaderProvider from "./service/LoaderProvider";
import AuthProvider from "./service/AuthProvider";
import Router from "./router/Router";

function App() {
  return (
    <>
      <AuthProvider>
        <LoaderProvider>
          <ThemeProvider theme={Theme}>
            <Router />
          </ThemeProvider>
        </LoaderProvider>
      </AuthProvider>
    </>
  );
}

export default App;

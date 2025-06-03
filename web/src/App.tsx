import Router from "./router/Router";
import { ThemeProvider } from "@mui/material";
import Theme from "./theme/MUICustomTheme";
import LoaderProvider from "./service/LoaderProvider";

function App() {
  return (
    <>
      <LoaderProvider>
        <ThemeProvider theme={Theme}>
          <Router />
        </ThemeProvider>
      </LoaderProvider>
    </>
  );
}

export default App;

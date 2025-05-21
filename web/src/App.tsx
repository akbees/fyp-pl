import Router from "./router/Router";
import { ThemeProvider } from "@mui/material";
import Theme from "./theme/MUICustomTheme";

function App() {
  return (
    <>
      <ThemeProvider theme={Theme}>
        <Router />
      </ThemeProvider>
    </>
  );
}

export default App;

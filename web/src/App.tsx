// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { ThemeProvider } from "@mui/material";
import Router from "./router/Router";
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

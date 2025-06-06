import { NavLink, Outlet } from "react-router";
import logo from "../assets/images/logo.png";
import StyledContent from "../theme/StyledContent";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import AppBar from "@mui/material/AppBar";
import { useContext } from "react";
import { LoaderContext } from "../service/LoaderProvider";
import Loader from "../components/Loader";
import Box from "@mui/material/Box";

const AuthLayout = () => {
  const { isLoaderOn } = useContext(LoaderContext);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={4}
        style={{
          backgroundColor: "rgb(233, 117, 168)",
          backgroundImage:
            "linear-gradient(177deg,rgb(114, 108, 248),rgb(233, 117, 168))",
        }}
      >
        {isLoaderOn ? <Loader /> : null}

        <Container maxWidth="xl">
          <Box sx={{ textAlign: "center", pt: 1 }}>
            <NavLink to="/">
              <img src={logo} alt="Logo" style={{ width: "75px" }} />
            </NavLink>
          </Box>
        </Container>
      </AppBar>

      <StyledContent>
        <Outlet />
      </StyledContent>

      <Container maxWidth="xl" sx={{ backgroundColor: "background.alternate" }}>
        <Typography variant="body1" align="center" color="secondary.light">
          Copyright © 2025 program-locale.mu All rights reserved.
        </Typography>
      </Container>
    </>
  );
};

export default AuthLayout;

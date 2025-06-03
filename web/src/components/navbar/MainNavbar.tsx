import "./MainNavbar.css";
import { NavLink } from "react-router";
import logo from "./../../assets/images/logo.png";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useState, MouseEvent, useContext } from "react";
import AppBar from "@mui/material/AppBar";
import Container from "@mui/material/Container";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import { useMediaQuery, useTheme } from "@mui/material";
import { LoaderContext } from "../../service/LoaderProvider";
import Loader from "../Loader";

const pages = [
  { id: 1, label: "theme", path: "theme" },
  { id: 2, label: "my booking", path: "my-booking" },
  { id: 3, label: "my event", path: "my-event" },
  { id: 4, label: "contact us", path: "contact-us" },
  { id: 5, label: "about us", path: "about-us" },
  { id: 6, label: "admin", path: "admin" },
];
const userLinks = [
  { id: 1, label: "account", path: "account" },
  { id: 2, label: "log out", path: "logout" },
];

const MainNavbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);

  const { isLoaderOn } = useContext(LoaderContext);

  const handleOpenNavMenu = (event: MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleOpenUserMenu = (event: MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  return (
    <AppBar
      position="sticky"
      elevation={4}
      style={{
        backgroundImage:
          "linear-gradient(177deg,rgb(220, 156, 254),rgb(0, 128, 128))",
      }}
    >
      {isLoaderOn ? <Loader /> : null}
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Box
            sx={{
              pt: 1,
              ml: 2,
              flexGrow: isMobile ? 1 : 0,
            }}
          >
            <NavLink to="/">
              <img src={logo} alt="Logo" className="navLogo" />
            </NavLink>
          </Box>

          <Box
            sx={{
              flexGrow: 1,
              justifyContent: "center",
              display: { xs: "none", md: "flex" },
            }}
          >
            {pages.map((page) => {
              return (
                <li key={page.id.toString()} className="navLinkList">
                  <NavLink to={page.path} className="navLink">
                    {page.label}
                  </NavLink>
                </li>
              );
            })}
          </Box>

          <Box
            sx={{
              justifyContent: "center",
              display: { xs: "none", md: "flex" },
            }}
          >
            <IconButton
              onClick={handleOpenUserMenu}
              sx={{ p: 0, mr: 8, color: "#edcdfe" }}
            >
              <AccountCircleIcon />
            </IconButton>
            <Menu
              disableScrollLock={true}
              elevation={1}
              sx={{
                mt: "30px",
                p: 0,
              }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              {userLinks.map((link) => (
                <MenuItem key={link.id} onClick={handleCloseUserMenu}>
                  <NavLink to={link.path} className="dropdownLink">
                    {link.label}
                  </NavLink>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          <Box
            sx={{
              flexGrow: 0,
              display: { xs: "flex", md: "none" },
            }}
          >
            <IconButton
              onClick={handleOpenNavMenu}
              sx={{ p: 0, mr: 8, color: "#edcdfe" }}
            >
              <MenuIcon />
            </IconButton>
            <Menu
              disableScrollLock={true}
              elevation={1}
              sx={{
                mt: "30px",
              }}
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
            >
              {pages.map((link) => (
                <MenuItem key={link.id} onClick={handleCloseNavMenu}>
                  <NavLink to={link.path} className="dropdownLink">
                    {link.label}
                  </NavLink>
                </MenuItem>
              ))}
              <Divider />
              {userLinks.map((link) => (
                <MenuItem key={link.id} onClick={handleCloseNavMenu}>
                  <NavLink to={link.path} className="dropdownLink">
                    {link.label}
                  </NavLink>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default MainNavbar;

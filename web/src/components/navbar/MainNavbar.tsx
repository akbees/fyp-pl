import {NavLink, useNavigate} from 'react-router';
import {useLocation} from 'react-router';
import logo from './../../assets/images/logo.png';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import {useState, MouseEvent, useContext, useEffect} from 'react';
import AppBar from '@mui/material/AppBar';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Menu from '@mui/material/Menu';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import {Stack, Typography, useMediaQuery, useTheme} from '@mui/material';
import {StyledLinkNav, StyledLinkMenu} from '../../theme/StyledLink';
import {AuthContext} from '../../service/AuthProvider';

const pages = [
  {
    label: 'events',
    path: '/event',
    access: ['Guest', 'ROLE_MEMBER', 'ROLE_ORGANIZER'],
  },
  {label: 'my booking', path: '/my-booking', access: ['ROLE_MEMBER']},
  {label: 'my event', path: '/my-event', access: ['ROLE_ORGANIZER']},
  {
    label: 'contact us',
    path: '/contact-us',
    access: ['Guest', 'ROLE_MEMBER', 'ROLE_ORGANIZER'],
  },
  {
    label: 'about us',
    path: '/about-us',
    access: ['Guest', 'ROLE_MEMBER', 'ROLE_ORGANIZER'],
  },
];

const userLinks = [
  {
    label: 'account',
    path: '/account',
    access: ['ROLE_MEMBER', 'ROLE_ORGANIZER', 'ROLE_ADMIN'],
  },
  {label: 'login', path: '/login', access: ['Guest']},
  {label: 'member signup', path: '/signup/member', access: ['Guest']},
  {label: 'organizer signup', path: '/signup/organizer', access: ['Guest']},
];

const MainNavbar = () => {
  const {clearUserData, userData} = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);

  useEffect(() => {
    // scroll to the top when routes changes
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, [location]);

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

  const logoutHandler = (event: MouseEvent) => {
    event.preventDefault();
    clearUserData();
  };

  const navigateTo = (route: string) => {
    navigate(route);
  };

  return (
    <AppBar
      position="sticky"
      elevation={4}
      style={{
        backgroundColor: 'rgb(233, 117, 168)',
        backgroundImage: 'linear-gradient(177deg,rgb(114, 108, 248),rgb(233, 117, 168))',
      }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{justifyContent: 'center'}}>
          <Box
            sx={{
              pt: 1,
              flexGrow: isMobile ? 1 : 0,
            }}>
            <NavLink to="/">
              <img src={logo} alt="Logo" style={{width: '75px'}} />
            </NavLink>
          </Box>

          <Box
            sx={{
              width: '75%',
              justifyContent: 'center',
              display: {xs: 'none', md: 'flex'},
            }}>
            <Stack direction="row" spacing={2}>
              {pages.map((page, index) => {
                if (page.access.includes(userData.role)) {
                  return (
                    <StyledLinkNav end to={page.path} key={index}>
                      {page.label}
                    </StyledLinkNav>
                  );
                }
                return null;
              })}
            </Stack>
          </Box>

          <Box
            sx={{
              display: {xs: 'none', md: 'flex'},
            }}>
            <Typography variant="body1" sx={{alignContent: 'space-around'}}>
              {userData.username}
            </Typography>
            <IconButton onClick={handleOpenUserMenu}>
              <AccountCircleIcon sx={{color: 'secondary.light'}} />
            </IconButton>
            <Menu
              disableScrollLock={true}
              elevation={2}
              sx={{
                mt: '30px',
              }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}>
              {userLinks.map((link, index) => {
                if (link.access.includes(userData.role)) {
                  return (
                    <StyledLinkMenu
                      key={index}
                      onClick={() => {
                        handleCloseUserMenu();
                        navigateTo(link.path);
                      }}>
                      {link.label}
                    </StyledLinkMenu>
                  );
                }
                return null;
              })}
              {userData.role === 'Guest' ? null : (
                <StyledLinkMenu onClick={event => logoutHandler(event)}>
                  Logout
                </StyledLinkMenu>
              )}
            </Menu>
          </Box>

          <Box
            sx={{
              display: {xs: 'flex', md: 'none'},
            }}>
            <Typography variant="body1" sx={{alignContent: 'space-around'}}>
              {userData.username}
            </Typography>

            <IconButton onClick={handleOpenNavMenu}>
              <MenuIcon sx={{color: 'secondary.light'}} />
            </IconButton>

            <Menu
              disableScrollLock={true}
              elevation={2}
              sx={{
                mt: '30px',
              }}
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}>
              {pages.map((link, index) => {
                if (link.access.includes(userData.role)) {
                  return (
                    <StyledLinkMenu
                      key={index}
                      onClick={() => {
                        handleCloseNavMenu();
                        navigateTo(link.path);
                      }}>
                      {link.label}
                    </StyledLinkMenu>
                  );
                }
                return null;
              })}
              <Divider />
              {userLinks.map((link, index) => (
                <StyledLinkMenu
                  key={index}
                  onClick={() => {
                    handleCloseNavMenu();
                    navigateTo(link.path);
                  }}>
                  {link.label}
                </StyledLinkMenu>
              ))}
              <StyledLinkMenu onClick={event => logoutHandler(event)}>
                Logout
              </StyledLinkMenu>
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default MainNavbar;

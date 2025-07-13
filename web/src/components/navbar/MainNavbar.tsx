import {NavLink, useNavigate} from 'react-router';
import logo from './../../assets/images/logo.png';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import {useState, MouseEvent, useContext} from 'react';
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
  {id: 1, label: 'theme', path: '/theme'},
  {id: 2, label: 'my booking', path: '/my-booking'},
  {id: 3, label: 'my event', path: '/my-event'},
  {id: 4, label: 'contact us', path: '/contact-us'},
  {id: 5, label: 'about us', path: '/about-us'},
  {id: 6, label: 'admin', path: '/admin'},
];
const userLinks = [
  {id: 1, label: 'account', path: '/account'},
  {id: 2, label: 'login', path: '/login'},
  {id: 3, label: 'member signup', path: '/signup/member'},
  {id: 4, label: 'organizer signup', path: '/signup/organizer'},
  {id: 5, label: 'reset password', path: '/reset-password'},
];

const MainNavbar = () => {
  const {clearUserData, userData, isLoggedIn} = useContext(AuthContext);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);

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

    // check is token is null before navigating to login
    if (localStorage.getItem('jwt_token') == null) {
      window.location.href = '/login';
    }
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
              {pages.map(page => {
                return (
                  <StyledLinkNav end to={page.path} key={page.id.toString()}>
                    {page.label}
                  </StyledLinkNav>
                );
              })}
            </Stack>
          </Box>

          <Box
            sx={{
              display: {xs: 'none', md: 'flex'},
            }}>
            {isLoggedIn ? (
              <Typography variant="body1" sx={{alignContent: 'space-around'}}>
                {userData.username}
              </Typography>
            ) : (
              <Typography variant="body1" sx={{alignContent: 'space-around'}}>
                {'Guest'}
              </Typography>
            )}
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
              {userLinks.map(link => (
                <StyledLinkMenu key={link.id} onClick={() => navigateTo(link.path)}>
                  {link.label}
                </StyledLinkMenu>
              ))}
              <StyledLinkMenu onClick={event => logoutHandler(event)}>
                Logout
              </StyledLinkMenu>
            </Menu>
          </Box>

          <Box
            sx={{
              display: {xs: 'flex', md: 'none'},
            }}>
            {isLoggedIn ? (
              <Typography variant="body1" sx={{alignContent: 'space-around'}}>
                {userData.username}
              </Typography>
            ) : (
              <Typography variant="body1" sx={{alignContent: 'space-around'}}>
                {'Guest'}
              </Typography>
            )}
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
              {pages.map(link => (
                <StyledLinkMenu key={link.id} onClick={() => navigateTo(link.path)}>
                  {link.label}
                </StyledLinkMenu>
              ))}
              <Divider />
              {userLinks.map(link => (
                <StyledLinkMenu key={link.id} onClick={() => navigateTo(link.path)}>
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

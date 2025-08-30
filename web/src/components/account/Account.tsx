import {Box, Button, Card, Container, Typography} from '@mui/material';
import CircularLoader from '../shared/CircularLoader';
import {useNavigate} from 'react-router';
import {useContext, useEffect, useState} from 'react';
import UserService, {User} from '../../service/UserService';
import ConfirmDialog, {ConfirmDialogProps} from '../alert/ConfirmDialog';
import {LoaderContext} from '../../service/LoaderProvider';
import {AuthContext} from '../../service/AuthProvider';

const ConfirmDialogDefaultProps = {
  isVisible: false,
  title: '',
  message: '',
};

const Account = () => {
  const navigate = useNavigate();
  const user = useContext(AuthContext);
  const {switchLoader} = useContext(LoaderContext);
  const [userData, setUserData] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [confirmDialogProp, setConfirmDialogProp] = useState<ConfirmDialogProps>(
    ConfirmDialogDefaultProps
  );

  useEffect(() => {
    if (userData === null) {
      getUserData();
    }
  }, []);

  const getUserData = async () => {
    try {
      setIsLoading(true);
      const response = await UserService.getUserData();

      if (response.status === 200) {
        setIsLoading(false);
        setUserData(response.data);
      }
    } catch (error: any) {
      setIsLoading(false);

      if (error.response.status === 500) {
        setError(error.response.data.message);
        return;
      }

      setError('Internal error occurred');
    }
  };

  const deleteUserHandler = () => {
    setConfirmDialogProp({
      isVisible: true,
      title: 'Confirm delete request',
      message: 'Are you sure to delete account?',
    });
  };

  const closeDialog = () => {
    setConfirmDialogProp(ConfirmDialogDefaultProps);
  };

  const deleteUserReq = async () => {
    try {
      closeDialog();
      switchLoader(true);

      if (userData && userData.id) {
        const response = await UserService.deleteUserReq(userData.id);

        if (response.status === 200) {
          switchLoader(false);
        }

        if (response.status === 200 && response.data.isInActive) {
          localStorage.removeItem('jwt_token');
          window.location.href = '/';
        }
      }
    } catch (error: any) {
      switchLoader(false);
      if (error.response.status === 500) {
        setError(error.response.data.message);
        return;
      }
      setError('Internal error occurred');
    }
  };

  return (
    <>
      <Container>
        <Box
          sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
          <Typography variant="h3">My Account</Typography>
        </Box>

        {error !== null ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
            }}>
            <Typography
              variant="body1"
              sx={{
                color: '#141414',
                backgroundColor: 'error.main',
                borderRadius: 8,
                textAlign: 'center',
                fontWeight: 'bold',
                px: 1,
              }}>
              {error}
            </Typography>
          </Box>
        ) : null}

        {isLoading ? <CircularLoader /> : null}
      </Container>

      {userData !== null ? (
        <Container sx={{display: 'flex', justifyContent: 'center', mt: 5}}>
          <Card
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              minWidth: '400px',
              width: 'auto',
              paddingY: '20px',
              paddingX: '15px',
            }}>
            <Box>
              <Box sx={{display: 'flex', flexDirection: 'row', my: 2}}>
                <Box sx={{width: 100}}>
                  <Typography variant="body1" fontWeight={'bold'} color="secondary.light">
                    Firstname:
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body1" color="secondary.light">
                    {userData?.firstname}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{display: 'flex', flexDirection: 'row', my: 2}}>
                <Box sx={{width: 100}}>
                  <Typography variant="body1" fontWeight={'bold'} color="secondary.light">
                    Lastname:
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body1" color="secondary.light">
                    {userData?.lastname}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{display: 'flex', flexDirection: 'row', my: 2}}>
                <Box sx={{width: 100}}>
                  <Typography variant="body1" fontWeight={'bold'} color="secondary.light">
                    Email:
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body1" color="secondary.light">
                    {userData?.email}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{display: 'flex', flexDirection: 'row', my: 2}}>
                <Box sx={{width: 100}}>
                  <Typography variant="body1" fontWeight={'bold'} color="secondary.light">
                    Mobile No:
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body1" color="secondary.light">
                    {userData?.mobileNo}
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  my: 2,
                }}>
                {user.userData.role !== 'ROLE_ADMIN' ? (
                  <Button
                    variant="contained"
                    size="large"
                    color="secondary"
                    sx={{mx: 3}}
                    onClick={() => deleteUserHandler()}>
                    <Typography variant="body1">Delete</Typography>
                  </Button>
                ) : null}

                <Button
                  variant="contained"
                  size="large"
                  color="secondary"
                  onClick={() => navigate('/account/update')}>
                  <Typography variant="body1">Update</Typography>
                </Button>
              </Box>
            </Box>
          </Card>
        </Container>
      ) : null}

      <ConfirmDialog
        isVisible={confirmDialogProp.isVisible}
        title={confirmDialogProp.title}
        message={confirmDialogProp.message}
        acceptHandler={deleteUserReq}
        cancelHandler={closeDialog}
      />
    </>
  );
};

export default Account;

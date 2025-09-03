import {useContext, useEffect, useState} from 'react';
import {useNavigate, useParams} from 'react-router';
import UserService from '../../../service/UserService';
import {Box, Button, Card, Container, Typography} from '@mui/material';
import CircularLoader from '../../shared/CircularLoader';
import ConfirmDialog, {ConfirmDialogProps} from '../../alert/ConfirmDialog';
import AlertDialog, {AlertDialogProps} from '../../alert/AlertDialog';
import {LoaderContext} from '../../../service/LoaderProvider';

const ConfirmDialogDefault = {
  isVisible: false,
  title: '',
  message: '',
  acceptHandler: () => {},
};

const AlertDialogDefault: AlertDialogProps = {
  isVisible: false,
  mode: 'success',
  title: '',
  message: '',
};

type UserType = {
  id: number;
  name: string;
  email: string;
  mobileNo: string;
  isActive: boolean;
  roleId: number;
  role: string;
  createdAt: string;
  modifiedAt: string;
};

const UserList = () => {
  let {userId} = useParams();
  const navigate = useNavigate();
  const {switchLoader} = useContext(LoaderContext);
  const [confirmDialog, setConfirmDialog] =
    useState<ConfirmDialogProps>(ConfirmDialogDefault);
  const [alertProps, setAlertProps] = useState(AlertDialogDefault);
  const [user, setUser] = useState<UserType | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null);

  useEffect(() => {
    if (userId !== undefined && user === null) {
      getUser(Number(userId));
    }
  }, [user]);

  const getUser = async (id: number) => {
    try {
      setIsLoading(true);
      const response = await UserService.getUserById(id);

      if (response.status === 200) {
        setIsLoading(false);
        setUser(response.data);
      }
    } catch (error: any) {
      setIsLoading(false);

      if (error.response.status === 500) {
        setErrorMessage(error.response.data.message);
        return;
      }

      setErrorMessage('an error occurred');
    }
  };

  const switchUserStatus = async () => {
    try {
      closeConfirmDialog();

      if (user === null) {
        throw new Error('No user to delete');
      }

      switchLoader(true);
      const newStatus = user.isActive ? '0' : '1';
      const response = await UserService.switchUserStatus({
        userId: user.id,
        isActive: newStatus,
      });

      if (response.status === 200) {
        switchLoader(false);
        setUser(null);

        openAlertDialog({
          isVisible: true,
          mode: 'success',
          title: 'Success Alert',
          message: response.data.message,
        });
      }
    } catch (error: any) {
      switchLoader(false);
      if (error.response.status === 500) {
        openAlertDialog({
          isVisible: true,
          mode: 'error',
          title: 'Error Alert',
          message: error.response.data.message,
        });
        return;
      }

      openAlertDialog({
        isVisible: true,
        mode: 'error',
        title: 'Error Alert',
        message: 'An error occurred',
      });
    }
  };

  const deleteUser = async () => {
    try {
      closeConfirmDialog();

      if (user === null) {
        throw new Error('No user to delete');
      }

      switchLoader(true);
      const response = await UserService.deleteUser(user.id);

      if (response.status === 200) {
        switchLoader(false);
        openAlertDialog({
          isVisible: true,
          mode: 'success',
          title: 'Success Alert',
          message: response.data.message,
        });
        setRedirectUrl('/user');
      }
    } catch (error: any) {
      switchLoader(false);
      if (error.response.status === 500) {
        openAlertDialog({
          isVisible: true,
          mode: 'error',
          title: 'Error Alert',
          message: error.response.data.message,
        });
        return;
      }

      openAlertDialog({
        isVisible: true,
        mode: 'error',
        title: 'Error Alert',
        message: 'An error occurred',
      });
    }
  };

  const closeConfirmDialog = () => {
    setConfirmDialog(ConfirmDialogDefault);
  };

  const closeAlertDialog = () => {
    setAlertProps(AlertDialogDefault);

    if (redirectUrl !== null) {
      navigate(redirectUrl);
    }
  };

  const openConfirmDialog = ({
    isVisible,
    title,
    message,
    acceptHandler,
  }: ConfirmDialogProps) => {
    setConfirmDialog({
      isVisible: isVisible,
      title: title,
      message: message,
      acceptHandler: acceptHandler,
    });
  };

  const openAlertDialog = ({isVisible, mode, title, message}: AlertDialogProps) => {
    setAlertProps({
      isVisible: isVisible,
      mode: mode,
      title: title,
      message: message,
    });
  };

  return (
    <>
      <Container>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Typography variant="h3">User Details</Typography>
        </Box>

        {errorMessage !== null ? (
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
              {errorMessage}
            </Typography>
          </Box>
        ) : null}

        {isLoading ? <CircularLoader /> : null}

        {user !== null ? (
          <Box sx={{display: 'flex', flexDirection: 'row', justifyContent: 'center'}}>
            <Card
              sx={{
                width: 550,
                display: 'flex',
                flexDirection: 'column',
                mt: 5,
                p: 5,
                gap: 1,
              }}>
              <Box sx={{display: 'flex', flexDirection: 'row'}}>
                <Box sx={{width: '35%'}}>
                  <Typography
                    variant="body1"
                    color="primary.light"
                    fontWeight="bold"
                    align="right">
                    Id:
                  </Typography>
                </Box>
                <Box sx={{width: '55%', pl: 3}}>
                  <Typography variant="body1" color="primary.light">
                    {user.id}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{display: 'flex', flexDirection: 'row'}}>
                <Box sx={{width: '35%'}}>
                  <Typography
                    variant="body1"
                    color="primary.light"
                    fontWeight="bold"
                    align="right">
                    Name:
                  </Typography>
                </Box>
                <Box sx={{width: '55%', pl: 3}}>
                  <Typography variant="body1" color="primary.light">
                    {user.name}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{display: 'flex', flexDirection: 'row'}}>
                <Box sx={{width: '35%'}}>
                  <Typography
                    variant="body1"
                    color="primary.light"
                    fontWeight="bold"
                    align="right">
                    Email:
                  </Typography>
                </Box>
                <Box sx={{width: '55%', pl: 3}}>
                  <Typography variant="body1" color="primary.light">
                    {user.email}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{display: 'flex', flexDirection: 'row'}}>
                <Box sx={{width: '35%'}}>
                  <Typography
                    variant="body1"
                    color="primary.light"
                    fontWeight="bold"
                    align="right">
                    Mobile No:
                  </Typography>
                </Box>
                <Box sx={{width: '55%', pl: 3}}>
                  <Typography variant="body1" color="primary.light">
                    {user.mobileNo}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{display: 'flex', flexDirection: 'row'}}>
                <Box sx={{width: '35%'}}>
                  <Typography
                    variant="body1"
                    color="primary.light"
                    fontWeight="bold"
                    align="right">
                    Role:
                  </Typography>
                </Box>
                <Box sx={{width: '55%', pl: 3}}>
                  <Typography variant="body1" color="primary.light">
                    {user.role}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{display: 'flex', flexDirection: 'row'}}>
                <Box sx={{width: '35%'}}>
                  <Typography
                    variant="body1"
                    color="primary.light"
                    fontWeight="bold"
                    align="right">
                    Status:
                  </Typography>
                </Box>
                <Box sx={{width: '55%', pl: 3}}>
                  <Typography variant="body1" color="primary.light">
                    {user.isActive ? 'active' : 'inactive'}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{display: 'flex', flexDirection: 'row'}}>
                <Box sx={{width: '35%'}}>
                  <Typography
                    variant="body1"
                    color="primary.light"
                    fontWeight="bold"
                    align="right">
                    Registered On:
                  </Typography>
                </Box>
                <Box sx={{width: '55%', pl: 3}}>
                  <Typography variant="body1" color="primary.light">
                    {user.createdAt}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{display: 'flex', flexDirection: 'row'}}>
                <Box sx={{width: '35%'}}>
                  <Typography
                    variant="body1"
                    color="primary.light"
                    fontWeight="bold"
                    align="right">
                    Modified On:
                  </Typography>
                </Box>
                <Box sx={{width: '55%', pl: 3}}>
                  <Typography variant="body1" color="primary.light">
                    {user.modifiedAt}
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  mt: 3,
                  gap: 1,
                }}>
                <Button
                  variant="contained"
                  color={user.isActive ? 'warning' : 'success'}
                  onClick={() => {
                    openConfirmDialog({
                      isVisible: true,
                      title: user.isActive
                        ? 'Confirm Activation'
                        : 'confirm deactivation',
                      message: 'Are you sure?',
                      acceptHandler: switchUserStatus,
                    });
                  }}>
                  {user.isActive ? 'deactivate' : 'activate'}
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  onClick={() => {
                    openConfirmDialog({
                      isVisible: true,
                      title: 'confirm Deletion',
                      message: 'Are you sure?',
                      acceptHandler: deleteUser,
                    });
                  }}>
                  delete
                </Button>
              </Box>
            </Card>
          </Box>
        ) : null}
      </Container>

      <ConfirmDialog
        isVisible={confirmDialog.isVisible}
        title={confirmDialog.title}
        message={confirmDialog.message}
        acceptHandler={confirmDialog.acceptHandler}
        cancelHandler={closeConfirmDialog}
      />

      <AlertDialog
        isVisible={alertProps.isVisible}
        mode={alertProps.mode}
        title={alertProps.title}
        message={alertProps.message}
        closeAlert={closeAlertDialog}
      />
    </>
  );
};

export default UserList;

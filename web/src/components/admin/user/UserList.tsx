import {useEffect, useState} from 'react';
import {useNavigate} from 'react-router';
import {
  Box,
  Button,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import CircularLoader from '../../shared/CircularLoader';
import UserService from '../../../service/UserService';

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
  const navigate = useNavigate();
  const [userList, setUserList] = useState<UserType[] | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (userList === null) {
      getUserList();
    }
  }, []);

  const getUserList = async () => {
    try {
      setIsLoading(true);
      const response = await UserService.getAllUsers();

      if (response.status === 200) {
        setIsLoading(false);
        setUserList(response.data);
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
          <Typography variant="h3">List of User</Typography>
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

        {userList !== null ? (
          <Box
            sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 5}}>
            <TableContainer component={Paper}>
              <Table sx={{minWidth: 700}} aria-label="system logs table">
                <TableHead>
                  <TableRow>
                    <TableCell align="center">Name</TableCell>
                    <TableCell align="center">Email</TableCell>
                    <TableCell align="center">Is Active</TableCell>
                    <TableCell align="center">Role</TableCell>
                    <TableCell align="center"></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {userList.length === 0 ? (
                    <TableRow
                      sx={{
                        '&:last-child td, &:last-child th': {border: 0},
                      }}>
                      <TableCell colSpan={5} align="center">
                        <Typography variant="body1" color="secondary.light">
                          No data to display
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    userList.map((row, index) => (
                      <TableRow
                        key={index}
                        sx={{
                          '&:last-child td, &:last-child th': {border: 0},
                          '&:hover': {
                            backgroundColor: 'rgba(22, 22, 22, 1)',
                          },
                        }}>
                        <TableCell align="center">{row.name}</TableCell>
                        <TableCell align="center">{row.email}</TableCell>
                        <TableCell align="center">
                          {row.isActive ? 'Active' : 'Inactive'}
                        </TableCell>
                        <TableCell align="center">{row.role}</TableCell>
                        <TableCell align="center" width={155}>
                          <Button
                            variant="contained"
                            color="info"
                            onClick={() => navigate(`/user/${row.id}`)}>
                            view
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        ) : null}
      </Container>
    </>
  );
};

export default UserList;

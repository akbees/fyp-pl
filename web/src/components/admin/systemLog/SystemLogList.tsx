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
import {useContext, useEffect, useState} from 'react';
import AdminService from '../../../service/AdminService';
import CircularLoader from '../../shared/CircularLoader';
import {useNavigate} from 'react-router';
import ConfirmDialog, {ConfirmDialogProps} from '../../alert/ConfirmDialog';
import {LoaderContext} from '../../../service/LoaderProvider';
import AlertDialog, {AlertDialogProps} from '../../alert/AlertDialog';

const ConfirmDialogDefaultProps = {
  isVisible: false,
  title: '',
  message: '',
};

const AlertDialogDefault: AlertDialogProps = {
  isVisible: false,
  mode: 'success',
  title: '',
  message: '',
};

type SystemLogType = {
  id: number;
  levelCode: number;
  levelName: string;
  channel: string;
  message: string;
  occurredAt: string;
};

type SystemLogTablePropsType = {
  systemLogList: SystemLogType[];
};

const SystemLogTable = ({systemLogList}: SystemLogTablePropsType) => {
  const navigate = useNavigate();

  return (
    <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 5}}>
      <TableContainer component={Paper}>
        <Table sx={{minWidth: 700}} aria-label="system logs table">
          <TableHead>
            <TableRow>
              <TableCell align="center">code</TableCell>
              <TableCell align="center">Level</TableCell>
              <TableCell align="center">Channel</TableCell>
              <TableCell align="center">Message</TableCell>
              <TableCell align="center">Occurred At</TableCell>
              <TableCell align="center"></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {systemLogList.length === 0 ? (
              <TableRow
                sx={{
                  '&:last-child td, &:last-child th': {border: 0},
                }}>
                <TableCell colSpan={6} align="center">
                  <Typography variant="body1" color="secondary.light">
                    No data to display
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              systemLogList.map((row, index) => (
                <TableRow
                  key={index}
                  sx={{
                    '&:last-child td, &:last-child th': {border: 0},
                    '&:hover': {
                      backgroundColor: 'rgba(22, 22, 22, 1)',
                    },
                  }}>
                  <TableCell align="center" width={20}>
                    {row.levelCode}
                  </TableCell>
                  <TableCell align="center" width={40}>
                    {row.levelName}
                  </TableCell>
                  <TableCell align="center" width={40}>
                    {row.channel}
                  </TableCell>
                  <TableCell align="left" width={200}>
                    {row.message}
                  </TableCell>
                  <TableCell align="center" width={100}>
                    {row.occurredAt}
                  </TableCell>
                  <TableCell align="center" width={80}>
                    <Button
                      variant="contained"
                      color="info"
                      onClick={() => navigate(`/log/${row.id}`)}>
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
  );
};

const SystemLogList = () => {
  const {switchLoader} = useContext(LoaderContext);
  const [systemLogList, setSystemLogList] = useState<SystemLogType[] | null>(null);
  const [errorMessage, setErrorMessage] = useState<String | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [confirmDialogProp, setConfirmDialogProp] = useState<ConfirmDialogProps>(
    ConfirmDialogDefaultProps
  );
  const [alertProps, setAlertProps] = useState(AlertDialogDefault);

  useEffect(() => {
    if (systemLogList === null) {
      getSystemLogList();
    }
  }, [systemLogList]);

  const getSystemLogList = async () => {
    try {
      setIsLoading(true);
      const response = await AdminService.getSystemLogList();

      if (response.status === 200) {
        setIsLoading(false);
        setSystemLogList(response.data);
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

  const clearLog = async () => {
    try {
      closeConfirmDialog();
      switchLoader(true);
      const response = await AdminService.clearLog();

      if (response.status === 200) {
        switchLoader(false);
        setSystemLogList(null);
        setAlertProps({
          isVisible: true,
          mode: 'success',
          title: 'Alert',
          message: response.data.message,
        });
      }
    } catch (error: any) {
      switchLoader(false);
      if (error.response.status === 500) {
        setAlertProps({
          isVisible: true,
          mode: 'error',
          title: 'Alert',
          message: error.response.data.message,
        });
        return;
      }

      setAlertProps({
        isVisible: true,
        mode: 'error',
        title: 'Alert',
        message: 'an error occurred',
      });
    }
  };

  const clearLogHandler = () => {
    setConfirmDialogProp({
      isVisible: true,
      title: 'Confirm delete',
      message: 'Are you sure to clear all logs',
    });
  };

  const closeConfirmDialog = () => {
    setConfirmDialogProp(ConfirmDialogDefaultProps);
  };

  const closeAlertDialog = () => {
    setAlertProps({
      isVisible: false,
      mode: 'success',
      title: '',
      message: '',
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
          <Typography variant="h3">System Logs</Typography>
          <Button variant="contained" onClick={() => clearLogHandler()}>
            Clear All
          </Button>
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

        {systemLogList !== null ? <SystemLogTable systemLogList={systemLogList} /> : null}

        <ConfirmDialog
          isVisible={confirmDialogProp.isVisible}
          title={confirmDialogProp.title}
          message={confirmDialogProp.message}
          acceptHandler={clearLog}
          cancelHandler={closeConfirmDialog}
        />

        <AlertDialog
          isVisible={alertProps.isVisible}
          mode={alertProps.mode}
          title={alertProps.title}
          message={alertProps.message}
          closeAlert={closeAlertDialog}
        />
      </Container>
    </>
  );
};

export default SystemLogList;

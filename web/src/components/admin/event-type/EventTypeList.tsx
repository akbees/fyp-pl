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
import EventService from '../../../service/EventService';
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

type CategoryType = {
  id: number;
  type: string;
  description: string;
};

const EventTypeList = () => {
  const navigate = useNavigate();
  const {switchLoader} = useContext(LoaderContext);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogProps>(
    ConfirmDialogDefaultProps
  );
  const [alertProps, setAlertProps] = useState(AlertDialogDefault);
  const [categoryList, setCategoryList] = useState<CategoryType[] | null>(null);
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (categoryList === null) {
      getCategoryList();
    }
  }, [categoryList]);

  const getCategoryList = async () => {
    try {
      setIsLoading(true);
      const response = await EventService.getEventTypeList();

      if (response.status === 200) {
        setIsLoading(false);
        setCategoryList(response.data);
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

  const filterCategoryList = (id: number) => {
    let filteredList = categoryList;

    if (categoryList !== null) {
      filteredList = categoryList.filter(row => row.id !== id);
      setCategoryList(filteredList);
    }
  };

  const deleteEventType = async () => {
    try {
      closeConfirmDialog();

      if (selectedRow === null) {
        setAlertProps({
          isVisible: true,
          mode: 'error',
          title: 'Alert',
          message: 'No row selected',
        });
        return;
      }

      switchLoader(true);
      const response = await EventService.dropEventType(selectedRow);

      if (response.status === 200) {
        switchLoader(false);
        filterCategoryList(selectedRow);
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
        message: 'Internal error occurred',
      });
    }
  };

  const deleteEventTypeHandler = (typeId: number) => {
    setSelectedRow(typeId);
    setConfirmDialog({
      isVisible: true,
      title: 'Confirm Delete',
      message: 'Are you sure to delete event type?',
    });
  };

  const closeConfirmDialog = () => {
    setConfirmDialog(ConfirmDialogDefaultProps);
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
          <Typography variant="h3">Event Type List</Typography>

          <Button
            variant="contained"
            color="secondary"
            onClick={() => navigate('/admin/event-type/create')}>
            add new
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

        {categoryList !== null ? (
          <Box
            sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 5}}>
            <TableContainer component={Paper}>
              <Table sx={{minWidth: 700}} aria-label="system logs table">
                <TableHead>
                  <TableRow>
                    <TableCell align="center">id</TableCell>
                    <TableCell align="center">Type</TableCell>
                    <TableCell align="center">Description</TableCell>
                    <TableCell align="center"></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {categoryList.length === 0 ? (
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
                    categoryList.map((row, index) => (
                      <TableRow
                        key={index}
                        sx={{
                          '&:last-child td, &:last-child th': {border: 0},
                          '&:hover': {
                            backgroundColor: 'rgba(22, 22, 22, 1)',
                          },
                        }}>
                        <TableCell align="center">{row.id}</TableCell>
                        <TableCell align="center">{row.type}</TableCell>
                        <TableCell align="center">{row.description}</TableCell>
                        <TableCell align="center" width={155}>
                          <Box sx={{display: 'flex', flexDirection: 'row', gap: 1}}>
                            <Button
                              variant="contained"
                              color="warning"
                              onClick={() =>
                                navigate(`/admin/event-type/update/${row.id}`)
                              }>
                              update
                            </Button>
                            <Button
                              variant="contained"
                              color="error"
                              onClick={() => deleteEventTypeHandler(row.id)}>
                              delete
                            </Button>
                          </Box>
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

      <ConfirmDialog
        isVisible={confirmDialog.isVisible}
        title={confirmDialog.title}
        message={confirmDialog.message}
        acceptHandler={deleteEventType}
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

export default EventTypeList;

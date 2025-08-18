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
import {useEffect, useState} from 'react';
import CircularLoader from '../shared/CircularLoader';
import BookingService from '../../service/BookingService';
import {useNavigate} from 'react-router';

type MyBookingType = {
  id: number;
  title: string;
  ticketType: string;
  quantity: number;
  status: string;
  date: string;
};

type MyBookListProps = {
  myBookingList: MyBookingType[];
};

const MyBookingList = ({myBookingList}: MyBookListProps) => {
  const navigate = useNavigate();

  const showBooking = (bookingId: number) => {
    navigate('/my-booking/view/' + bookingId);
  };

  return (
    <>
      <Container>
        <Paper elevation={0} sx={{backgroundColor: 'background.alternate', p: 3}}>
          <Typography variant="h5">{'My Booking List'}</Typography>

          <Box sx={{display: 'flex', justifyContent: 'center', pt: 4}}>
            <TableContainer component={Paper} sx={{width: '70vw'}}>
              <Table sx={{width: '100%'}} aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>Id</TableCell>
                    <TableCell align="center">Title</TableCell>
                    <TableCell align="center">Ticket Type</TableCell>
                    <TableCell align="center">Quantity</TableCell>
                    <TableCell align="center">Date</TableCell>
                    <TableCell align="center">Time</TableCell>
                    <TableCell align="center">Status</TableCell>
                    <TableCell align="center"></TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {myBookingList.map(row => (
                    <TableRow
                      key={row.id}
                      sx={{
                        '&:last-child td, &:last-child th': {border: 0},
                        '&:hover': {
                          backgroundColor: 'rgba(22, 22, 22, 1)',
                        },
                      }}>
                      <TableCell width={25}>{row.id}</TableCell>
                      <TableCell align="center">{row.title}</TableCell>
                      <TableCell width={90} align="center">
                        {row.ticketType}
                      </TableCell>
                      <TableCell width={70} align="center">
                        {row.quantity}
                      </TableCell>
                      <TableCell width={90} align="center">
                        {row.date.substring(0, 10)}
                      </TableCell>
                      <TableCell width={50} align="center">
                        {row.date.substring(11, 16)}
                      </TableCell>
                      <TableCell width={80} align="center">
                        {row.status}
                      </TableCell>
                      <TableCell width={70} align="center">
                        <Button
                          variant="outlined"
                          color="info"
                          onClick={() => showBooking(row.id)}>
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Paper>
      </Container>
    </>
  );
};

const MyBooking = () => {
  const [myBookingList, setMyBookingList] = useState<MyBookingType[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (myBookingList === null) {
      getMyBookingList();
    }
  }, []);

  const getMyBookingList = async () => {
    try {
      setIsLoading(true);
      const response = await BookingService.getMyBookingList();

      if (response.status === 200) {
        setIsLoading(false);
        setMyBookingList(response.data);
      }
    } catch (error: any) {
      setIsLoading(false);

      if (error.response && error.response.status === 500) {
        setError(error.response.data.message);
        return;
      }

      setError(error.message);
    }
  };

  return (
    <>
      <Container>
        <Box>
          <Typography variant="h3">My Booking</Typography>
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
      </Container>

      {isLoading && error === null ? <CircularLoader /> : null}

      {!isLoading && myBookingList !== null ? (
        <MyBookingList myBookingList={myBookingList} />
      ) : null}
    </>
  );
};

export default MyBooking;

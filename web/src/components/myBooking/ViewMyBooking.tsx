import {Box, Container, Divider, Grid, Paper, Typography} from '@mui/material';
import {useEffect, useState} from 'react';
import {useParams} from 'react-router';
import BookingService from '../../service/BookingService';
import CircularLoader from '../shared/CircularLoader';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import {AdvancedMarker, APIProvider, Map, Pin} from '@vis.gl/react-google-maps';

const VITE_GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const VITE_GOOGLE_MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_ID;

type LocationType = {lat: number; lng: number};
type AttendeeType = {id: number; firstname: string; lastname: string};

type MyBookingType = {
  id: number;
  title: string;
  date: string;
  address: string;
  location: LocationType;
  status: string;
  ticketType: string;
  ticketPrice: string;
  quantity: number;
  totalCost: number;
  qrCode: string;
  attendees: AttendeeType[];
};

const ViewMyBooking = () => {
  let {bookingId} = useParams();
  const [error, setError] = useState<string | null>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [myBooking, setMyBooking] = useState<MyBookingType | null>(null);
  const [tabDisplay, setTabDisplay] = useState<string>('detail');

  useEffect(() => {
    if (myBooking === null) {
      getMyBooking();
    }
  }, []);

  const getMyBooking = async () => {
    try {
      setIsLoading(true);
      const response = await BookingService.getMyBookingById(Number(bookingId));

      if (response.status === 200) {
        setIsLoading(false);
        setMyBooking(response.data);
      }
    } catch (error: any) {
      setIsLoading(false);

      if (error.response && error.response.status === 500) {
        setError(error.response.data.message);
        return;
      }

      setError('internal error occurred');
    }
  };

  return (
    <>
      <Container>
        <Box>
          <Typography variant="h3">My Booking Details</Typography>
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

        {!isLoading && myBooking !== null ? (
          <Paper sx={{p: 3}}>
            <Grid container spacing={2}>
              <Grid size={{xs: 12, sm: 12, md: 6, lg: 6, xl: 6}}>
                <Typography variant="h6" mr={2} color="primary.light" gutterBottom>
                  {'Event Details: '}
                </Typography>

                <Box sx={{mb: 1, display: 'flex'}}>
                  <Box sx={{width: '100px'}}>
                    <Typography variant="body1" mr={2} color="secondary.light">
                      {'Title: '}
                    </Typography>
                  </Box>
                  <Box sx={{width: '80%'}}>
                    <Typography variant="body1" color="primary.light">
                      {myBooking.title}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{mb: 1, display: 'flex'}}>
                  <Box sx={{width: '100px'}}>
                    <Typography variant="body1" mr={2} color="secondary.light">
                      {'Address: '}
                    </Typography>
                  </Box>
                  <Box sx={{width: 'auto'}}>
                    <Typography variant="body1" color="primary.light">
                      {myBooking.address}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{mb: 1, display: 'flex'}}>
                  <Box sx={{display: 'flex', width: '100px'}}>
                    <CalendarMonthIcon
                      fontSize="inherit"
                      sx={{color: 'secondary.light'}}
                    />
                    <Typography variant="body1" ml={1} color="secondary.light">
                      {'Date: '}
                    </Typography>
                  </Box>
                  <Box sx={{width: 'auto'}}>
                    <Typography variant="body1" color="primary.light">
                      {myBooking.date.substring(0, 10)}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{mb: 1, display: 'flex'}}>
                  <Box sx={{display: 'flex', width: '100px'}}>
                    <AccessTimeIcon fontSize="inherit" sx={{color: 'secondary.light'}} />
                    <Typography variant="body1" ml={1} color="secondary.light">
                      {'Time: '}
                    </Typography>
                  </Box>
                  <Box sx={{width: 'auto'}}>
                    <Typography variant="body1" color="primary.light">
                      {myBooking.date.substring(11, 16)}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{mb: 1, display: 'flex'}}>
                  <Box sx={{width: '100px'}}>
                    <Typography variant="body1" mr={2} color="secondary.light">
                      {'Status: '}
                    </Typography>
                  </Box>
                  <Box sx={{width: 'auto'}}>
                    <Typography variant="body1" color="primary.light">
                      {myBooking.status}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{mt: 3, mb: 3}} />

                <Typography variant="h6" mr={2} color="primary.light" gutterBottom>
                  {'Qr Code: '}
                </Typography>

                <Box sx={{display: 'flex', justifyContent: 'center'}}>
                  <Box
                    component="img"
                    src={myBooking.qrCode}
                    alt="qr code"
                    sx={{
                      width: '200px',
                      borderRadius: '5px',
                    }}
                  />
                </Box>
              </Grid>

              <Grid size={{xs: 12, sm: 12, md: 6, lg: 6, xl: 6}}>
                <Typography variant="h6" mr={2} color="primary.light" gutterBottom>
                  {'Ticket Details: '}
                </Typography>

                <Box sx={{mb: 1, display: 'flex'}}>
                  <Box sx={{width: '100px'}}>
                    <Typography variant="body1" mr={2} color="secondary.light">
                      {'Ticket Type: '}
                    </Typography>
                  </Box>
                  <Box sx={{width: 'auto'}}>
                    <Typography variant="body1" color="primary.light">
                      {myBooking.ticketType}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{mb: 1, display: 'flex'}}>
                  <Box sx={{width: '100px'}}>
                    <Typography variant="body1" mr={2} color="secondary.light">
                      {'Ticket Price: '}
                    </Typography>
                  </Box>
                  <Box sx={{width: 'auto'}}>
                    <Typography variant="body1" color="primary.light">
                      {'Rs ' + myBooking.ticketPrice}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{mb: 1, display: 'flex'}}>
                  <Box sx={{width: '100px'}}>
                    <Typography variant="body1" mr={2} color="secondary.light">
                      {'Quantity: '}
                    </Typography>
                  </Box>
                  <Box sx={{width: 'auto'}}>
                    <Typography variant="body1" color="primary.light">
                      {myBooking.quantity + ' tickets'}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{mb: 1, display: 'flex'}}>
                  <Box sx={{width: '100px'}}>
                    <Typography variant="body1" mr={2} color="secondary.light">
                      {'Total Cost: '}
                    </Typography>
                  </Box>
                  <Box sx={{width: 'auto'}}>
                    <Typography variant="body1" color="primary.light">
                      {'Rs ' + myBooking.totalCost}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{mt: 3, mb: 3}} />

                <Typography variant="h6" mr={2} color="primary.light" gutterBottom>
                  {'Attendees: '}
                </Typography>

                {myBooking.attendees.length === 0 ? (
                  <Typography variant="body2" color="info">
                    This booking has no other attendee{' '}
                  </Typography>
                ) : null}

                <ul style={{listStyleType: 'square', color: 'lavender'}}>
                  {myBooking.attendees.map(attendee => (
                    <li key={attendee.id} style={{color: '#c2afe9'}}>
                      <Typography
                        variant="body1"
                        color="primary.light"
                        sx={{textTransform: 'capitalize'}}>
                        {attendee.firstname + ' ' + attendee.lastname}
                      </Typography>
                    </li>
                  ))}
                </ul>
              </Grid>

              <Grid size={12}>
                <Divider sx={{mt: 3, mb: 3}} />
              </Grid>

              <Grid size={12}>
                <Typography variant="h6" mr={2} color="primary.light" gutterBottom>
                  {'Event Location: '}
                </Typography>

                <Box sx={{width: 'auto', maxWidth: '700px', marginX: 'auto', mb: 3}}>
                  <APIProvider
                    apiKey={VITE_GOOGLE_API_KEY}
                    onLoad={() => console.log('Maps API has loaded.')}>
                    <Map
                      mapId={VITE_GOOGLE_MAP_ID}
                      style={{width: '100%', height: '70vH'}}
                      defaultCenter={{
                        lat: myBooking.location.lat,
                        lng: myBooking.location.lng,
                      }}
                      defaultZoom={10}
                      scrollwheel={false}
                      gestureHandling={'greedy'}
                      disableDefaultUI={false}
                      zoomControl={true}>
                      <AdvancedMarker
                        key={'eventLocation'}
                        position={{
                          lat: myBooking.location.lat,
                          lng: myBooking.location.lng,
                        }}
                        clickable={false}>
                        <Pin
                          scale={1.4}
                          background={'#754ccd'}
                          glyphColor={'#000'}
                          borderColor={'#bb449d'}
                        />
                      </AdvancedMarker>
                    </Map>
                  </APIProvider>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        ) : (
          <CircularLoader />
        )}
      </Container>
    </>
  );
};

export default ViewMyBooking;

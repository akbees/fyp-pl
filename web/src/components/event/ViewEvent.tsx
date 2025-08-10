import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import {useEffect, useState} from 'react';
import {useNavigate, useParams} from 'react-router';
import EventService from '../../service/EventService';
import CircularLoader from '../shared/CircularLoader';
import {AdvancedMarker, APIProvider, Map, Pin} from '@vis.gl/react-google-maps';

const VITE_GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const VITE_GOOGLE_MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_ID;

type TicketType = {ticketId: number; ticketType: string; price: string; quantity: number};

type EventType = {
  id: string;
  title: string;
  address: string;
  location: {lat: number; lng: number};
  date: string;
  time: string;
  type: string;
  capacity: number;
  tickets: TicketType[];
  banner: string;
  description: string;
};

const ViewEvent = () => {
  let {eventId} = useParams();
  const navigate = useNavigate();
  const [eventData, setEventData] = useState<EventType | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [display, setDisplay] = useState<string>('detail');

  useEffect(() => {
    if (eventData === null) {
      getMyEvent();
    }
  }, []);

  const getMyEvent = async () => {
    try {
      setIsLoading(true);
      const response = await EventService.getEvent(Number(eventId));

      if (response.status === 200) {
        setIsLoading(false);
        setEventData(response.data);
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

  const toggleTapDisplay = (event: React.MouseEvent<HTMLElement>, value: string) => {
    event.preventDefault();
    setDisplay(prev => (value === '' ? prev : value));
  };

  const goToBookingForm = () => {
    if (eventData && eventData.id) {
      navigate('/event/book/' + eventData.id);
    }
  };

  const getHtmlDesc = (desc: string) => {
    return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style> 
          body {
            font-family: Arial;
            padding: 10px;
            background-color: rgb(20, 20, 20);
            color:'#c2afe9';
            padding:0; margin:0;
            overflow:hidden;
            height:auto;
          }
          img {            
            max-width: 100%;
            height: auto;
            display: block;
          }
        </style>
      </head>
      <body>
        ${desc !== null ? desc : 'no description'}
      </body>
    </html>
  `;
  };

  return (
    <>
      <Container>
        <Box>
          <Typography variant="h3">Event</Typography>
        </Box>

        {!isLoading && error !== null ? (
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

        {eventData !== null ? (
          <Box>
            <Grid container spacing={2}>
              <Grid size={12}>
                <Typography variant="h4" color="primary.light">
                  {eventData.title}
                </Typography>
              </Grid>

              <Grid size={12}>
                <Box
                  component="img"
                  src={eventData.banner}
                  alt="banner"
                  sx={{
                    width: '100%',
                    borderRadius: '5px',
                  }}
                />
              </Grid>

              <Grid size={12} sx={{display: 'flex', justifyContent: 'center'}}>
                <ToggleButtonGroup
                  color="info"
                  value={display}
                  exclusive
                  aria-label="Platform"
                  sx={{color: '#000000ff', '&:active': {color: '#000000ff'}}}>
                  <ToggleButton
                    value="detail"
                    onChange={toggleTapDisplay}
                    sx={{
                      color: 'primary.light',
                      '&.Mui-selected': {
                        color: 'white',
                      },
                    }}>
                    detail
                  </ToggleButton>

                  <ToggleButton
                    value="ticket"
                    onChange={toggleTapDisplay}
                    sx={{
                      color: 'primary.light',
                      '&.Mui-selected': {
                        color: 'white',
                      },
                    }}>
                    ticket
                  </ToggleButton>

                  <ToggleButton
                    value="location"
                    onChange={toggleTapDisplay}
                    sx={{
                      color: 'primary.light',
                      '&.Mui-selected': {
                        color: 'white',
                      },
                    }}>
                    location
                  </ToggleButton>
                </ToggleButtonGroup>
              </Grid>

              {/* display details */}
              {display === 'detail' ? (
                <Grid size={12}>
                  <Paper
                    elevation={0}
                    sx={{backgroundColor: 'background.alternate', p: 3}}>
                    <Typography variant="h5">{'details'}</Typography>

                    <Box sx={{display: 'flex', justifyContent: 'flex-start'}}>
                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: '1rem',
                          textTransform: 'capitalize',
                          fontWeight: 'bold',
                          mr: 1,
                        }}>
                        {'address: '}
                      </Typography>

                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: '1rem',
                          color: 'primary.light',
                          textTransform: 'capitalize',
                        }}>
                        {eventData.address}
                      </Typography>
                    </Box>

                    <Box sx={{display: 'flex', justifyContent: 'flex-start'}}>
                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: '1rem',
                          textTransform: 'capitalize',
                          fontWeight: 'bold',
                          mr: 1,
                        }}>
                        {'date: '}
                      </Typography>

                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: '1rem',
                          color: 'primary.light',
                        }}>
                        {eventData.date.substring(0, 10)}
                      </Typography>
                    </Box>

                    <Box sx={{display: 'flex', justifyContent: 'flex-start'}}>
                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: '1rem',
                          textTransform: 'capitalize',
                          fontWeight: 'bold',
                          mr: 1,
                        }}>
                        {'time: '}
                      </Typography>

                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: '1rem',
                          color: 'primary.light',
                        }}>
                        {eventData.date.substring(11, 16)}
                      </Typography>
                    </Box>

                    <Box sx={{display: 'flex', justifyContent: 'flex-start'}}>
                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: '1rem',
                          textTransform: 'capitalize',
                          fontWeight: 'bold',
                          mr: 1,
                        }}>
                        {'type: '}
                      </Typography>

                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: '1rem',
                          color: 'primary.light',
                          textTransform: 'capitalize',
                        }}>
                        {eventData.type}
                      </Typography>
                    </Box>

                    <Box sx={{display: 'flex', flexDirection: 'column'}}>
                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: '1rem',
                          textTransform: 'capitalize',
                          fontWeight: 'bold',
                          mr: 1,
                          mt: 5,
                        }}>
                        {'description'}
                      </Typography>

                      <div
                        dangerouslySetInnerHTML={{
                          __html: getHtmlDesc(eventData.description),
                        }}
                      />
                    </Box>
                  </Paper>
                </Grid>
              ) : null}

              {/* display tickets */}
              {display === 'ticket' ? (
                <Grid size={12}>
                  <Paper
                    elevation={0}
                    sx={{backgroundColor: 'background.alternate', p: 3}}>
                    <Typography variant="h5">{'ticket'}</Typography>

                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        pt: 4,
                      }}>
                      <TableContainer component={Paper} sx={{width: '30vw', mb: 4}}>
                        <Table sx={{width: '100%'}} aria-label="simple table">
                          <TableHead>
                            <TableRow>
                              <TableCell>Type</TableCell>
                              <TableCell align="center">Price (Rs)</TableCell>
                              <TableCell align="center">Seats (available)</TableCell>
                            </TableRow>
                          </TableHead>

                          <TableBody>
                            {eventData.tickets.map(row => (
                              <TableRow
                                key={row.ticketId}
                                sx={{'&:last-child td, &:last-child th': {border: 0}}}>
                                <TableCell>{row.ticketType}</TableCell>
                                <TableCell align="center">{row.price}</TableCell>
                                <TableCell align="center">{row.quantity}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>

                      <Button
                        variant="contained"
                        color="primary"
                        onClick={() => goToBookingForm()}>
                        book this event
                      </Button>
                    </Box>
                  </Paper>
                </Grid>
              ) : null}

              {/* display location */}
              {display === 'location' ? (
                <Grid size={12}>
                  <Paper
                    elevation={0}
                    sx={{backgroundColor: 'background.alternate', p: 3}}>
                    <Typography variant="h5">{'location'}</Typography>

                    <Box sx={{width: 'auto', maxWidth: '700px', marginX: 'auto', mb: 3}}>
                      <APIProvider
                        apiKey={VITE_GOOGLE_API_KEY}
                        onLoad={() => console.log('Maps API has loaded.')}>
                        <Map
                          mapId={VITE_GOOGLE_MAP_ID}
                          style={{width: '100%', height: '70vH'}}
                          defaultCenter={{
                            lat: eventData.location.lat,
                            lng: eventData.location.lng,
                          }}
                          defaultZoom={10}
                          scrollwheel={false}
                          gestureHandling={'greedy'}
                          disableDefaultUI={false}
                          zoomControl={true}>
                          <AdvancedMarker
                            key={'eventLocation'}
                            position={{
                              lat: eventData.location.lat,
                              lng: eventData.location.lng,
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
                  </Paper>
                </Grid>
              ) : null}
            </Grid>
          </Box>
        ) : null}
      </Container>
    </>
  );
};

export default ViewEvent;

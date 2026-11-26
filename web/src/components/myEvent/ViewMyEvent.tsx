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

type MyEventType = {
  id: string;
  title: string;
  status: number;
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

const ViewMyEvent = () => {
  let {eventId} = useParams();
  const navigate = useNavigate();
  const [myEvent, setMyEvent] = useState<MyEventType | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [tabDisplay, setTabDisplay] = useState<string>('detail');

  useEffect(() => {
    if (myEvent === null) {
      getMyEvent();
    }
  }, []);

  const getMyEvent = async () => {
    try {
      setIsLoading(true);
      const response = await EventService.getEvent(Number(eventId));

      if (response.status === 200) {
        setIsLoading(false);
        setMyEvent(response.data);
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

  const toggleTabDisplay = (event: React.MouseEvent<HTMLElement>, value: string) => {
    event.preventDefault();
    setTabDisplay(prev => (value === '' ? prev : value));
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
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <Typography variant="h3">My Event</Typography>

          <Box sx={{alignContent: 'space-around'}}>
            <Button
              variant="contained"
              color="secondary"
              onClick={() => navigate('/my-event/update/' + myEvent?.id)}>
              Edit Event
            </Button>
          </Box>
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

        {!isLoading && myEvent !== null ? (
          <Box>
            <Grid container spacing={2}>
              <Grid size={12}>
                <Typography variant="h4" color="primary.light">
                  {myEvent.title}
                </Typography>
              </Grid>

              <Grid size={12}>
                <Box
                  component="img"
                  src={myEvent.banner}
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
                  value={tabDisplay}
                  exclusive
                  aria-label="Platform"
                  sx={{color: '#000000ff', '&:active': {color: '#000000ff'}}}>
                  <ToggleButton
                    value="detail"
                    onChange={toggleTabDisplay}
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
                    onChange={toggleTabDisplay}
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
                    onChange={toggleTabDisplay}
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
              {tabDisplay === 'detail' ? (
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
                        {'status: '}
                      </Typography>

                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: '1rem',
                          color: 'primary.light',
                          textTransform: 'capitalize',
                        }}>
                        {myEvent.status === 1 ? 'active' : 'inactive'}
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
                        {'address: '}
                      </Typography>

                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: '1rem',
                          color: 'primary.light',
                          textTransform: 'capitalize',
                        }}>
                        {myEvent.address}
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
                        {myEvent.date.substring(0, 10)}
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
                        {myEvent.date.substring(11, 16)}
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
                        {'capacity: '}
                      </Typography>

                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: '1rem',
                          color: 'primary.light',
                        }}>
                        {myEvent.capacity}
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
                        }}>
                        {myEvent.type}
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
                          __html: getHtmlDesc(myEvent.description),
                        }}
                      />
                    </Box>
                  </Paper>
                </Grid>
              ) : null}

              {/* display tickets */}
              {tabDisplay === 'ticket' ? (
                <Grid size={12}>
                  <Paper
                    elevation={0}
                    sx={{backgroundColor: 'background.alternate', p: 3}}>
                    <Typography variant="h5">{'ticket'}</Typography>

                    <Box sx={{display: 'flex', justifyContent: 'center', pt: 4}}>
                      <TableContainer component={Paper} sx={{width: '30vw'}}>
                        <Table sx={{width: '100%'}} aria-label="simple table">
                          <TableHead>
                            <TableRow>
                              <TableCell>Type</TableCell>
                              <TableCell align="center">Price (Rs)</TableCell>
                              <TableCell align="center">Seats (available)</TableCell>
                            </TableRow>
                          </TableHead>

                          <TableBody>
                            {myEvent.tickets.map(row => (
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
                    </Box>
                  </Paper>
                </Grid>
              ) : null}

              {/* display location */}
              {tabDisplay === 'location' ? (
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
                            lat: myEvent.location.lat,
                            lng: myEvent.location.lng,
                          }}
                          defaultZoom={10}
                          scrollwheel={false}
                          gestureHandling={'greedy'}
                          disableDefaultUI={false}
                          zoomControl={true}>
                          <AdvancedMarker
                            key={'eventLocation'}
                            position={{
                              lat: myEvent.location.lat,
                              lng: myEvent.location.lng,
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
        ) : (
          <CircularLoader />
        )}
      </Container>
    </>
  );
};

export default ViewMyEvent;

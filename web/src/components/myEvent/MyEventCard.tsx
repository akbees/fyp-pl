import {Box, Chip, Grid, Paper, Typography} from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import {useNavigate} from 'react-router';

type MyEventCardProps = {
  id: string;
  title: string;
  address: string;
  date: string;
  time: string;
  type: string;
  banner: string;
};

const MyEventCard = (myEvent: MyEventCardProps) => {
  const navigate = useNavigate();

  const handleClick = (id: string) => {
    navigate('/my-event/view/' + id);
  };

  return (
    <>
      <Paper
        onClick={_event => handleClick(myEvent.id)}
        sx={{
          width: '100%',
          height: '300px',
          mt: '15px',
          mb: '5px',
          borderRadius: 2,
          overflow: 'hidden',
          boxShadow: 0,
          cursor: 'pointer',
          '&:hover': {
            boxShadow: 6,
          },
        }}>
        <Grid container spacing={1}>
          <Grid
            size={5}
            sx={{
              px: 2,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}>
            <Box component={'div'}>
              <Typography variant="body1" fontSize={'18pt'} color="secondary.main">
                {myEvent.title.length > 30
                  ? myEvent.title.slice(0, 30) + '...'
                  : myEvent.title}
              </Typography>
            </Box>

            <Box component={'div'}>
              <Typography variant="body2" fontSize={'16pt'} color="secondary.dark">
                {myEvent.address}
              </Typography>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'flex-start',
                  mt: 2,
                }}>
                <Box sx={{display: 'flex', alignItems: 'center'}}>
                  <CalendarMonthIcon fontSize="small" />
                  <Typography variant="body2" color="primary.light">
                    {myEvent.date}
                  </Typography>
                </Box>
                <Box sx={{display: 'flex', alignItems: 'center', ml: 2}}>
                  <AccessTimeIcon fontSize="small" />
                  <Typography variant="body2" color="primary.light">
                    {myEvent.time}
                  </Typography>
                </Box>
              </Box>

              <Box mt={2}>
                <Chip
                  label={myEvent.type}
                  color="primary"
                  component="p"
                  size="small"
                  sx={{fontSize: '12pt', textTransform: 'capitalize'}}
                />
              </Box>
            </Box>
          </Grid>

          <Grid size={7}>
            <Box
              component="img"
              src={myEvent.banner}
              alt="banner"
              sx={{
                width: '100%',
                height: '300px',
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          </Grid>
        </Grid>
      </Paper>
    </>
  );
};

export default MyEventCard;

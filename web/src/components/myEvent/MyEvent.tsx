import {Box, Button, Container, Typography} from '@mui/material';
import MyEventCard from './MyEventCard';
import {useNavigate} from 'react-router';

const MyEvent = () => {
  const navigate = useNavigate();

  return (
    <>
      <Container>
        <Box
          sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
          <Typography variant="h3">My Event</Typography>
          <Box sx={{alignContent: 'space-around'}}>
            <Button
              variant="contained"
              color="secondary"
              onClick={() => navigate('/my-event/create')}>
              Create Event
            </Button>
          </Box>
        </Box>

        <Box>
          <MyEventCard />
          <MyEventCard />
          <MyEventCard />
        </Box>
      </Container>
    </>
  );
};

export default MyEvent;

import {Box, Button, Card, Typography} from '@mui/material';

const MyEventCard = () => {
  return (
    <>
      <Card elevation={5} sx={{display: 'flex', flexDirection: 'row', my: '15px'}}>
        <img
          src={'https://otayo.com/wp-content/uploads/2025/05/bollyland-grid.jpg'}
          alt="Logo"
          style={{width: '250px'}}
        />
        <Box sx={{width: '100%', alignContent: 'space-around', alignItems: 'end', p: 2}}>
          <Typography variant="h5">My Event Card</Typography>
          <Typography variant="h6">date:</Typography>
          <Typography variant="h6">time:</Typography>
          <Typography variant="h6">location:</Typography>
        </Box>
        <Box sx={{alignContent: 'space-around', p: 2}}>
          <Button variant="outlined" color="secondary">
            View
          </Button>
        </Box>
      </Card>
    </>
  );
};

export default MyEventCard;

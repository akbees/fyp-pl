import {Box, Container, Typography} from '@mui/material';

const AdminEventList = () => {
  return (
    <>
      <Container>
        <Box
          sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
          <Typography variant="h3">Event Type List</Typography>
        </Box>
        <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <Typography variant="h3" color="error.light">
            Coming soon
          </Typography>
          <Typography variant="body1" color="info.main">
            This feature is still being developed.
          </Typography>
        </Box>
      </Container>
    </>
  );
};

export default AdminEventList;

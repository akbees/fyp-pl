import {Box, Container, Typography} from '@mui/material';

const Home = () => {
  return (
    <>
      <Container>
        <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <Typography variant="h3" color="primary.light">
            Welcome
          </Typography>
          <Typography variant="h3" color="primary.light">
            to
          </Typography>
          <Typography variant="h3" color="primary.light">
            Programme Locale
          </Typography>
        </Box>
      </Container>
    </>
  );
};

export default Home;

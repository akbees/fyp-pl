import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

const CircularLoader = () => {
  return (
    <>
      <Container
        sx={{
          minHeight: '50vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <CircularProgress color="secondary" size={50} />
        <Typography variant="h4" align="center" ml={2}>
          Loading...
        </Typography>
      </Container>
    </>
  );
};

export default CircularLoader;

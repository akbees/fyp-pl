import { Box, Container, Typography } from "@mui/material";
import GppMaybeIcon from "@mui/icons-material/GppMaybe";

const Error404 = () => {
  return (
    <>
      <Container
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <Box>
          <GppMaybeIcon sx={{ fontSize: "4rem", color: "error.main" }} />
        </Box>
        <Typography variant="h1" color="error.main">
          Error 404
        </Typography>
        <Typography variant="h4" color="info.dark">
          Page Not Found!
        </Typography>
      </Container>
    </>
  );
};

export default Error404;

import { Box, Container, Typography } from "@mui/material";
import GppMaybeIcon from "@mui/icons-material/GppMaybe";

const AccessDenied = () => {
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
          Access Denied
        </Typography>
        <Typography variant="h4" color="info.dark">
          You don't have access to the requested page
        </Typography>
      </Container>
    </>
  );
};

export default AccessDenied;

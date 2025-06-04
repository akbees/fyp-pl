import Box from "@mui/material/Box";
import LinearProgress from "@mui/material/LinearProgress";

const Loader = () => {
  return (
    <Box sx={{ position: "absolute", top: 0, width: "100%" }}>
      <LinearProgress color="secondary" />
    </Box>
  );
};

export default Loader;

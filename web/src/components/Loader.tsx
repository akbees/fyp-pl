import Box from "@mui/material/Box";
import LinearProgress from "@mui/material/LinearProgress";

const Loader = () => {
  return (
    <Box sx={{ position: "sticky", top: 0, left: 0, width: "100%", zIndex: 2000 }}>
      <LinearProgress color="secondary" />
    </Box>
  );
};

export default Loader;

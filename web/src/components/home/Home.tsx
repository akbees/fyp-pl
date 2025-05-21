import { Typography } from "@mui/material";

const Home = () => {
  return (
    <>
      <div className="container rows">
        <Typography variant="h1" color="primary">
          Homepage {"{primary}"}
        </Typography>
        <Typography variant="h1" color="secondary">
          Homepage {"{secondary}"}
        </Typography>
      </div>
    </>
  );
};

export default Home;

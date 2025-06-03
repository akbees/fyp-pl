import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Card, Box, Stack, Divider, Chip } from "@mui/material";
import { useContext } from "react";
import { LoaderContext } from "../../service/LoaderProvider";

const MuiTheme = () => {
  const { switchLoader } = useContext(LoaderContext);
  return (
    <>
      <div className="container">
        <h1>Homepage</h1>
      </div>
      <p>primary:purple, secondary:white</p>
      <div className="container justifyContentCenter">
        <Button
          variant="contained"
          color="info"
          onClick={() => {
            switchLoader(true);
          }}
        >
          show loader
        </Button>
        <Button
          variant="contained"
          color="info"
          onClick={() => {
            switchLoader(false);
          }}
        >
          hide loader
        </Button>
      </div>

      <p className="textCenter">colors</p>
      <div className="container justifyContentCenter">
        <button className="btn primaryColor">Primary Color</button>
        <button className="btn secondaryColor">Secondary Color</button>
        <button className="btn alternateColor">Alternate Color</button>
        <button className="btn successColor">Success</button>
        <button className="btn warningColor">Warning</button>
        <button className="btn criticalColor">Critical</button>
      </div>
      <br />
      <p className="textCenter">background</p>
      <div className="container justifyContentCenter">
        <button className="btn primaryBg">primaryBg</button>
        <button className="btn secondaryBg">SecondaryBg</button>
        <button className="btn alternateBg">AlternateBg</button>

        <button className="btn successBgColor alternateColor">Success</button>
        <button className="btn warningBgColor alternateColor">Warning</button>
        <button className="btn criticalBgColor alternateColor">Critical</button>
      </div>
      <br />
      <div className="container justifyContentCenter">
        <Typography sx={{ boxShadow: "0px 1px 10px 0px rgb(220, 156, 254)" }}>
          Shadow 4 [rgb(220, 156, 254)]
        </Typography>
      </div>
      <br />
      <div className="container justifyContentCenter">
        <Typography sx={{ boxShadow: "0px 1px 10px 0px rgb(180, 180, 180)" }}>
          shadow 4 [rgb(180, 180, 180)]
        </Typography>
      </div>
      <br />
      <div className="container justifyContentCenter">
        <Button variant="contained" color="primary">
          primary
        </Button>
        <Button variant="contained" color="secondary">
          {/* <AccessAlarm /> */}
          secondary
        </Button>
        <Button variant="contained" color="info">
          info
        </Button>
        <Button variant="contained" color="success">
          success
        </Button>
        <Button variant="contained" color="warning">
          warning
        </Button>
        <Button variant="contained" color="error">
          {/* <ThreeDRotation /> */}
          error
        </Button>
        <Button variant="contained" size="medium">
          {/* <ThreeDRotation /> */}
          default
        </Button>
        <Button variant="contained" disabled>
          Disabled
        </Button>
      </div>
      <div className="container justifyContentCenter">
        <div className="rows">
          <p>Typography</p>
          <Typography variant="h1">h1. Heading</Typography>
          <Typography variant="h2">h2. Heading</Typography>
          <Typography variant="h3">h3. Heading</Typography>
          <Typography variant="h4">h4. Heading</Typography>
          <Typography variant="h5">h5. Heading</Typography>
          <Typography variant="h6">h6. Heading</Typography>
          <br />
          <Typography variant="subtitle1">Subtitle 1</Typography>
          <Typography variant="subtitle2">Subtitle 2</Typography>

          <Typography variant="body1" color="primary">
            BODY 1: Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Suscipit repudiandae laborum libero laboriosam, beatae explicabo
            odit et earum ipsa eius in atque illum, obcaecati nobis accusantium
            error voluptas fugit eos. Quisquam non cumque placeat culpa optio
            doloremque, consectetur a provident cum debitis autem, iure,
            repudiandae eos nisi in. Earum facere blanditiis atque pariatur nisi
            ut quam et eaque, in ipsum?
          </Typography>
          <Typography variant="body2" color="secondary">
            BODY 2: Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Suscipit repudiandae laborum libero laboriosam, beatae explicabo
            odit et earum ipsa eius in atque illum, obcaecati nobis accusantium
            error voluptas fugit eos. Quisquam non cumque placeat culpa optio
            doloremque, consectetur a provident cum debitis autem, iure,
            repudiandae eos nisi in. Earum facere blanditiis atque pariatur nisi
            ut quam et eaque, in ipsum?
          </Typography>
          <br />
          <div className="container cols justifyContentSpaceAround">
            <Card variant="elevation" elevation={4} sx={{ maxWidth: 360 }}>
              <Box sx={{ p: 2 }}>
                <Stack
                  direction="row"
                  sx={{ justifyContent: "space-between", alignItems: "center" }}
                >
                  <Typography gutterBottom variant="h5" component="div">
                    Toothbrush
                  </Typography>
                  <Typography gutterBottom variant="h6" component="div">
                    $4.50
                  </Typography>
                </Stack>
                <Typography variant="body2">
                  Pinstriped cornflower blue cotton blouse takes you on a walk
                  to the park or just down the hall.
                </Typography>
              </Box>
              <Divider />
              <Box sx={{ p: 2 }}>
                <Typography gutterBottom variant="body2">
                  Select type
                </Typography>
                <Stack direction="row" spacing={1}>
                  <Chip color="primary" label="Soft" size="small" />
                  <Chip color="secondary" label="Medium" size="small" />
                  <Chip color="error" label="Hard" size="small" />
                </Stack>
              </Box>
            </Card>
            <Card variant="elevation" elevation={4} sx={{ maxWidth: 360 }}>
              <Box sx={{ p: 2 }}>
                <Stack
                  direction="row"
                  sx={{ justifyContent: "space-between", alignItems: "center" }}
                >
                  <Typography gutterBottom variant="h5" component="div">
                    Toothbrush
                  </Typography>
                  <Typography gutterBottom variant="h6" component="div">
                    $4.50
                  </Typography>
                </Stack>
                <Typography variant="body2">
                  Pinstriped cornflower blue cotton blouse takes you on a walk
                  to the park or just down the hall.
                </Typography>
              </Box>
              <Divider />
              <Box sx={{ p: 2 }}>
                <Typography gutterBottom variant="body2">
                  Select type
                </Typography>
                <Stack direction="row" spacing={1}>
                  <Chip color="primary" label="Soft" size="small" />
                  <Chip color="secondary" label="Medium" size="small" />
                  <Chip color="error" label="Hard" size="small" />
                </Stack>
              </Box>
            </Card>
            <Card variant="elevation" elevation={4} sx={{ maxWidth: 360 }}>
              <Box sx={{ p: 2 }}>
                <Stack
                  direction="row"
                  sx={{ justifyContent: "space-between", alignItems: "center" }}
                >
                  <Typography gutterBottom variant="h5" component="div">
                    Toothbrush
                  </Typography>
                  <Typography gutterBottom variant="h6" component="div">
                    $4.50
                  </Typography>
                </Stack>
                <Typography variant="body2">
                  Pinstriped cornflower blue cotton blouse takes you on a walk
                  to the park or just down the hall.
                </Typography>
              </Box>
              <Divider />
              <Box sx={{ p: 2 }}>
                <Typography gutterBottom variant="body2">
                  Select type
                </Typography>
                <Stack direction="row" spacing={1}>
                  <Chip color="primary" label="Soft" size="small" />
                  <Chip color="secondary" label="Medium" size="small" />
                  <Chip color="error" label="Hard" size="small" />
                </Stack>
              </Box>
            </Card>
            <Card variant="elevation" elevation={4} sx={{ maxWidth: 360 }}>
              <Box sx={{ p: 2 }}>
                <Stack
                  direction="row"
                  sx={{ justifyContent: "space-between", alignItems: "center" }}
                >
                  <Typography gutterBottom variant="h5" component="div">
                    Toothbrush
                  </Typography>
                  <Typography gutterBottom variant="h6" component="div">
                    $4.50
                  </Typography>
                </Stack>
                <Typography variant="body2">
                  Pinstriped cornflower blue cotton blouse takes you on a walk
                  to the park or just down the hall.
                </Typography>
              </Box>
              <Divider />
              <Box sx={{ p: 2 }}>
                <Typography gutterBottom variant="body2">
                  Select type
                </Typography>
                <Stack direction="row" spacing={1}>
                  <Chip color="primary" label="Soft" size="small" />
                  <Chip color="secondary" label="Medium" size="small" />
                  <Chip color="error" label="Hard" size="small" />
                </Stack>
              </Box>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
};

export default MuiTheme;

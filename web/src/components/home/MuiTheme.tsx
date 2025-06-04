import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Card, Box, Stack, Divider, Chip, Container } from "@mui/material";
import { useContext } from "react";
import { LoaderContext } from "../../service/LoaderProvider";

const MuiTheme = () => {
  const { switchLoader } = useContext(LoaderContext);
  return (
    <>
      <Container>
        <Typography variant="h3">Theme Page</Typography>

        <Stack direction="row" spacing={1} sx={{ justifyContent: "center" }}>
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
        </Stack>

        <Stack
          direction="row"
          spacing={1}
          sx={{ mt: 4, justifyContent: "center" }}
        >
          <Typography sx={{ boxShadow: "0px 1px 10px 0px rgb(220, 156, 254)" }}>
            Shadow 4 [rgb(220, 156, 254)]
          </Typography>
          <Typography sx={{ boxShadow: "0px 1px 10px 0px rgb(180, 180, 180)" }}>
            shadow 4 [rgb(180, 180, 180)]
          </Typography>
        </Stack>

        <Stack
          direction="row"
          spacing={1}
          sx={{ mt: 4, justifyContent: "center" }}
        >
          <Button variant="text" color="primary">
            primary
          </Button>
          <Button variant="text" color="secondary">
            secondary
          </Button>
          <Button variant="text" color="info">
            info
          </Button>
          <Button variant="text" color="success">
            success
          </Button>
          <Button variant="text" color="warning">
            warning
          </Button>
          <Button variant="text" color="error">
            error
          </Button>
          <Button variant="text" size="medium">
            default
          </Button>
          <Button variant="text" disabled>
            Disabled
          </Button>
        </Stack>
        <Stack
          direction="row"
          spacing={1}
          sx={{ mt: 4, justifyContent: "center" }}
        >
          <Button variant="contained" color="primary">
            primary
          </Button>
          <Button variant="contained" color="secondary">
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
            error
          </Button>
          <Button variant="contained" size="medium">
            default
          </Button>
          <Button variant="contained" disabled>
            Disabled
          </Button>
        </Stack>
        <Stack
          direction="row"
          spacing={1}
          sx={{ mt: 4, justifyContent: "center" }}
        >
          <Button variant="outlined" color="primary">
            primary
          </Button>
          <Button variant="outlined" color="secondary">
            secondary
          </Button>
          <Button variant="outlined" color="info">
            info
          </Button>
          <Button variant="outlined" color="success">
            success
          </Button>
          <Button variant="outlined" color="warning">
            warning
          </Button>
          <Button variant="outlined" color="error">
            error
          </Button>
          <Button variant="outlined" size="medium">
            default
          </Button>
          <Button variant="outlined" disabled>
            Disabled
          </Button>
        </Stack>
      </Container>

      <Container maxWidth="xl" disableGutters>
        <Stack direction="column" spacing={2}>
          <Box>
            <Typography variant="body1">Typography</Typography>
            <Typography variant="h1">h1. Heading</Typography>
            <Typography variant="h2">h2. Heading</Typography>
            <Typography variant="h3">h3. Heading</Typography>
            <Typography variant="h4">h4. Heading</Typography>
            <Typography variant="h5">h5. Heading</Typography>
            <Typography variant="h6">h6. Heading</Typography>
            <br />
            <Typography variant="subtitle1">Subtitle 1</Typography>
            <Typography variant="subtitle2">Subtitle 2</Typography>
          </Box>

          <Box>
            <Typography variant="body1">
              BODY 1: Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Suscipit repudiandae laborum libero laboriosam, beatae explicabo
              odit et earum ipsa eius in atque illum, obcaecati nobis
              accusantium error voluptas fugit eos. Quisquam non cumque placeat
              culpa optio doloremque, consectetur a provident cum debitis autem,
              iure, repudiandae eos nisi in. Earum facere blanditiis atque
              pariatur nisi ut quam et eaque, in ipsum?
            </Typography>
            <br />
            <Typography variant="body2">
              BODY 2: Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Suscipit repudiandae laborum libero laboriosam, beatae explicabo
              odit et earum ipsa eius in atque illum, obcaecati nobis
              accusantium error voluptas fugit eos. Quisquam non cumque placeat
              culpa optio doloremque, consectetur a provident cum debitis autem,
              iure, repudiandae eos nisi in. Earum facere blanditiis atque
              pariatur nisi ut quam et eaque, in ipsum?
            </Typography>
          </Box>
        </Stack>
      </Container>

      <br />

      <Container maxWidth="xl">
        <Stack
          direction={{ sm: "column", lg: "row" }}
          spacing={{ xs: 2, lg: 4 }}
          sx={{
            justifyContent: "space-evenly",
            alignItems: "center",
          }}
        >
          <Card variant="elevation" elevation={4} sx={{ maxWidth: 360 }}>
            <Box sx={{ p: 2 }}>
              <Stack
                direction="row"
                sx={{
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography gutterBottom variant="h5" component="div">
                  Toothbrush
                </Typography>
                <Typography gutterBottom variant="h6" component="div">
                  $4.50
                </Typography>
              </Stack>
              <Typography variant="body2">
                Pinstriped cornflower blue cotton blouse takes you on a walk to
                the park or just down the hall.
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
                sx={{
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography gutterBottom variant="h5" component="div">
                  Toothbrush
                </Typography>
                <Typography gutterBottom variant="h6" component="div">
                  $4.50
                </Typography>
              </Stack>
              <Typography variant="body2">
                Pinstriped cornflower blue cotton blouse takes you on a walk to
                the park or just down the hall.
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
                sx={{
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography gutterBottom variant="h5" component="div">
                  Toothbrush
                </Typography>
                <Typography gutterBottom variant="h6" component="div">
                  $4.50
                </Typography>
              </Stack>
              <Typography variant="body2">
                Pinstriped cornflower blue cotton blouse takes you on a walk to
                the park or just down the hall.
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
        </Stack>
      </Container>
    </>
  );
};

export default MuiTheme;

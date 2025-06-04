import "./footer.css";
import "../../index.css";
import {
  FaSquareInstagram,
  FaSquareFacebook,
  FaSquareXTwitter,
} from "react-icons/fa6";
import { Box, Container, Divider, Stack, Typography } from "@mui/material";
import StyledLinkNav, { StyledLinkIcon } from "../../theme/StyledLinkNav";

const Footer = () => {
  return (
    <>
      <Container
        maxWidth="xl"
        sx={{
          backgroundColor: "background.alternate",
          marginX: 0,
          pt: "2rem",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row", md: "row" }}
          spacing={2}
          sx={{
            justifyContent: "space-around",
            mb: "2rem",
          }}
        >
          <Box>
            <Typography variant="h5" align="center" color="secondary.main">
              Customer
            </Typography>
            <Stack spacing={2} sx={{ mt: 2, mb: 2, textAlign: "center" }}>
              <StyledLinkNav to={""}>Privacy Policy</StyledLinkNav>
              <StyledLinkNav to={""}>Refund terms</StyledLinkNav>
              <StyledLinkNav to={""}>Claim Refund</StyledLinkNav>
            </Stack>
          </Box>

          <Box>
            <Typography variant="h5" align="center" color="secondary.main">
              Clients
            </Typography>
            <Stack spacing={2} sx={{ mt: 2, mb: 2, textAlign: "center" }}>
              <StyledLinkNav to={""}>Advertise with us</StyledLinkNav>
              <StyledLinkNav to={""}>Our Pricing</StyledLinkNav>
              <StyledLinkNav to={""}>Why choose us</StyledLinkNav>
            </Stack>
          </Box>

          <Box>
            <Typography variant="h5" align="center" color="secondary.main">
              Company
            </Typography>
            <Stack spacing={2} sx={{ mt: 2, mb: 2, textAlign: "center" }}>
              <StyledLinkNav to={""}>About Us</StyledLinkNav>
              <StyledLinkNav to={""}>Our Services</StyledLinkNav>
              <StyledLinkNav to={""}>Contact us</StyledLinkNav>
            </Stack>
          </Box>
        </Stack>

        <Typography variant="h5" align="center" color="secondary.main">
          Follow Us On
        </Typography>
        <Stack
          direction="row"
          spacing={4}
          sx={{ mb: "2rem", justifyContent: "center" }}
        >
          <Typography variant="h3" align="center" color="primary.light">
            <StyledLinkIcon to={""}>
              <FaSquareFacebook />
            </StyledLinkIcon>
          </Typography>
          <Typography variant="h3" align="center" color="primary.light">
            <StyledLinkIcon to={""}>
              <FaSquareInstagram />
            </StyledLinkIcon>
          </Typography>
          <Typography variant="h3" align="center" color="primary.light">
            <StyledLinkIcon to={""}>
              <FaSquareXTwitter />
            </StyledLinkIcon>
          </Typography>
        </Stack>

        <Divider />

        <Typography variant="body1" align="center" color="secondary.light">
          Copyright © 2025 program-locale.mu All rights reserved.
        </Typography>
      </Container>
    </>
  );
};

export default Footer;

import "./footer.css";
import "../../index.css";
import {
  FaSquareInstagram,
  FaSquareFacebook,
  FaSquareXTwitter,
} from "react-icons/fa6";
import { Box, Container, Divider, Stack, Typography } from "@mui/material";
import StyledNavLink, { StyledIconLink } from "../../theme/StyledNavLink";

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
              <StyledNavLink to={""}>Privacy Policy</StyledNavLink>
              <StyledNavLink to={""}>Refund terms</StyledNavLink>
              <StyledNavLink to={""}>Claim Refund</StyledNavLink>
            </Stack>
          </Box>

          <Box>
            <Typography variant="h5" align="center" color="secondary.main">
              Clients
            </Typography>
            <Stack spacing={2} sx={{ mt: 2, mb: 2, textAlign: "center" }}>
              <StyledNavLink to={""}>Advertise with us</StyledNavLink>
              <StyledNavLink to={""}>Our Pricing</StyledNavLink>
              <StyledNavLink to={""}>Why choose us</StyledNavLink>
            </Stack>
          </Box>

          <Box>
            <Typography variant="h5" align="center" color="secondary.main">
              Company
            </Typography>
            <Stack spacing={2} sx={{ mt: 2, mb: 2, textAlign: "center" }}>
              <StyledNavLink to={""}>About Us</StyledNavLink>
              <StyledNavLink to={""}>Our Services</StyledNavLink>
              <StyledNavLink to={""}>Contact us</StyledNavLink>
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
            <StyledIconLink to={""}>
              <FaSquareFacebook />
            </StyledIconLink>
          </Typography>
          <Typography variant="h3" align="center" color="primary.light">
            <StyledIconLink to={""}>
              <FaSquareInstagram />
            </StyledIconLink>
          </Typography>
          <Typography variant="h3" align="center" color="primary.light">
            <StyledIconLink to={""}>
              <FaSquareXTwitter />
            </StyledIconLink>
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

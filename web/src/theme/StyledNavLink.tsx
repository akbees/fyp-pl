import { styled } from "@mui/material/styles";
import { NavLink } from "react-router";

export const StyledMenuLink = styled(NavLink)(({ theme }) => ({
  textDecoration: "none",
  textTransform: "capitalize",
  color: theme.palette.secondary.light,
  fontWeight: "400",
  fontSize: "0.8rem",
  transition: "color 0.3s",
  "&:hover": {
    color: theme.palette.secondary.light,
    fontWeight: "400",
    fontSize: "0.8rem",
    textDecoration: "none",
  },
}));

export const StyledIconLink = styled(NavLink)(({ theme }) => ({
  color: theme.palette.primary.light,
  transition: "color 0.3s",
  "&:hover": {
    color: theme.palette.secondary.light,
  },
}));

const StyledNavLink = styled(NavLink)(({ theme }) => ({
  textDecoration: "none",
  textTransform: "capitalize",
  color: theme.palette.secondary.light,
  fontWeight: "500",
  fontSize: "1rem",
  transition: "color 0.3s",

  "&.active": {
    color: theme.palette.secondary.dark,
    fontWeight: "500",
    fontSize: "1rem",
    textDecoration: "none",
  },
  "&:hover": {
    color: theme.palette.secondary.dark,
    fontWeight: "500",
    fontSize: "1rem",
    textDecoration: "none",
  },
}));

export default StyledNavLink;

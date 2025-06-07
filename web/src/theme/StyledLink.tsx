import { MenuItem } from "@mui/material";
import { styled } from "@mui/material/styles";
import { NavLink } from "react-router";

export const StyledLinkMenu = styled(MenuItem)(({ theme }) => ({
  textDecoration: "none",
  textTransform: "capitalize",
  color: theme.palette.secondary.light,
  fontWeight: "400",
  fontSize: "0.7rem",
  transition: "color 0.3s",
  "&:hover": {
    color: theme.palette.secondary.light,
    fontWeight: "400",
    fontSize: "0.7rem",
    textDecoration: "none",
  },
}));

export const StyledLinkIcon = styled(NavLink)(({ theme }) => ({
  color: theme.palette.primary.light,
  transition: "color 0.3s",
  "&:hover": {
    color: theme.palette.secondary.light,
  },
}));

export const StyledLinkNav = styled(NavLink)(({ theme }) => ({
  textDecoration: "none",
  textTransform: "capitalize",
  color: theme.palette.secondary.light,
  fontWeight: "500",
  fontSize: "0.9rem",
  transition: "color 0.3s",

  "&.active": {
    color: theme.palette.secondary.dark,
    fontWeight: "500",
    fontSize: "0.9rem",
    textDecoration: "none",
  },
  "&:hover": {
    color: theme.palette.secondary.dark,
    fontWeight: "500",
    fontSize: "0.9rem",
    textDecoration: "none",
  },
}));

const StyledLink = styled(NavLink)(({ theme }) => ({
  textDecoration: "none",
  textTransform: "capitalize",
  color: theme.palette.secondary.main,
  fontWeight: "500",
  fontSize: "0.7rem",
  transition: "color 0.3s",

  "&.active": {
    color: theme.palette.secondary.dark,
    fontWeight: "500",
    fontSize: "0.7rem",
    textDecoration: "none",
  },
  "&:hover": {
    color: theme.palette.secondary.light,
    fontWeight: "500",
    fontSize: "0.7rem",
    textDecoration: "none",
  },
}));

export default StyledLink;

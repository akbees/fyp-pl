import { styled } from "@mui/material/styles";

const StyledContent = styled("div", {
  name: "MuiContent",
  slot: "root",
})(({ theme }) => ({
  minHeight: "70vh",
  backgroundColor: theme.palette.background.default,
  paddingTop: "1rem",
  paddingBottom: "5rem",
}));

export default StyledContent;

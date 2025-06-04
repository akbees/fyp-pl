import { PaletteColor } from "@mui/material";

declare module "@mui/material" {
  export interface TypeBackground {
    main: string;
    alternate: string;
  }
}

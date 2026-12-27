// material-ui
import { createTheme } from "@mui/material/styles";

// third-party
import { presetPalettes } from "@ant-design/colors";

// project import
import ThemeOption from "./theme";

// ==============================|| DEFAULT THEME - PALETTE  ||============================== //

const Palette = (mode) => {
  const colors = presetPalettes;

  const greyPrimary = [
    "#ffffff",
    "#fafafa",
    "#f5f5f5",
    "#f0f0f0",
    "#d9d9d9",
    "#bfbfbf",
    "#8c8c8c",
    "#595959",
    "#262626",
    "#141414",
    "#000000",
  ];
  const greyAscent = ["#fafafa", "#bfbfbf", "#434343", "#1f1f1f"];
  const greyConstant = ["#fafafb", "#e6ebf1"];

  colors.grey = [...greyPrimary, ...greyAscent, ...greyConstant];

  const paletteColor = ThemeOption(colors);

  return createTheme({
    palette: {
      mode,
      common: {
        black: "#0B0E11",
        white: "#FFFFFF",
      },
      ...paletteColor,
      primary: {
        ...paletteColor.primary,
        lighter: "#ECFCCB",
        light: "#D9F99D",
        main: "#B4F82B",
        dark: "#84CC16",
        darker: "#4D7C0F",
        contrastText: "#0B0E11",
      },
      text: {
        primary: "#0B0E11",
        secondary: "#64748B",
        disabled: "#94A3B8",
      },
      action: {
        disabled: "#CBD5E1",
      },
      divider: "#E8ECEF",
      background: {
        paper: "#FFFFFF",
        default: "#F4F6F8",
      },
    },
  });
};

export default Palette;

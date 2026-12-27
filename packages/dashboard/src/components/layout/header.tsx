// material-ui
// assets
import { MenuOpenOutlined, MenuOutlined } from "@mui/icons-material";
import { AppBar, IconButton, Toolbar, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";

// project import
import AppBarStyled from "./header/appBarStyled";
import HeaderContent from "./header/headerContent";

// ==============================|| MAIN LAYOUT - HEADER ||============================== //

function Header({
  open,
  handleDrawerToggle,
}: {
  open: boolean;
  handleDrawerToggle: () => void;
}) {
  const theme = useTheme();
  const matchDownMD = useMediaQuery(theme.breakpoints.down("lg"));

  const iconBackColor = "grey.100";
  const iconBackColorOpen = "grey.200";

  const mainHeader = (
    <Toolbar sx={{ px: { xs: 2, lg: 3 }, minHeight: 64 }}>
      <IconButton
        disableRipple
        aria-label="open drawer"
        onClick={handleDrawerToggle}
        edge="start"
        color="secondary"
        sx={{
          color: "#0B0E11",
          bgcolor: open ? "#F1F5F9" : "#F8FAFC",
          border: "1px solid #E8ECEF",
          borderRadius: "10px",
          width: 36,
          height: 36,
          ml: { xs: 0, lg: -0.5 },
          mr: 1.5,
          "&:hover": { bgcolor: "#E2E8F0" },
        }}
      >
        {!open ? <MenuOutlined sx={{ fontSize: 18 }} /> : <MenuOpenOutlined sx={{ fontSize: 18 }} />}
      </IconButton>
      <HeaderContent />
    </Toolbar>
  );

  // app-bar params
  const appBar: React.ComponentProps<typeof AppBar> = {
    position: "fixed",
    color: "inherit",
    elevation: 0,
    sx: {
      bgcolor: "#FFFFFF",
      borderBottom: `1px solid ${theme.palette.divider}`,
      boxShadow: "0 1px 2px rgba(11,14,17,0.03)",
    },
  };

  return (
    <>
      {!matchDownMD ? (
        <AppBarStyled open={open} {...appBar}>
          {mainHeader}
        </AppBarStyled>
      ) : (
        <AppBar {...appBar}>{mainHeader}</AppBar>
      )}
    </>
  );
}
export default Header;

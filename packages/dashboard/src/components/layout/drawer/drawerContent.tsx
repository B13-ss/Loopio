import { Box } from "@mui/material";
import Link from "next/link";

import LoopioLogo from "../../loopio/LoopioLogo";
import NavCard from "./drawerContent/navCard";
import Navigation from "./drawerContent/navigation";
import SimpleBar from "./drawerContent/simpleBar";

function DrawerContent() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        bgcolor: "#0B0E11",
        color: "#E2E8F0",
      }}
    >
      {/* Loopio Brand Header */}
      <Box
        component={Link}
        href="/"
        sx={{
          display: "flex",
          alignItems: "center",
          px: 2.5,
          py: 2.25,
          textDecoration: "none",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          flexShrink: 0,
        }}
      >
        <LoopioLogo variant="full" theme="dark" size={30} />
      </Box>

      {/* Scrollable Navigation */}
      <SimpleBar
        sx={{
          flex: 1,
          minHeight: 0,
          "& .simplebar-content": {
            display: "flex",
            flexDirection: "column",
            minHeight: "100%",
          },
        }}
      >
        <Box sx={{ flex: 1, pb: 1 }}>
          <Navigation />
        </Box>
        <NavCard />
      </SimpleBar>
    </Box>
  );
}

export default DrawerContent;

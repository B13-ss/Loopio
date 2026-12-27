// material-ui
import { Box, List, Typography } from "@mui/material";

import { useAppStore } from "../../../../../lib/appStore";
import { MenuItemGroup } from "../../../../menuItems/types";
// project import
import NavItem from "./navItem";

// ==============================|| NAVIGATION - LIST GROUP ||============================== //

function NavGroup({ item }: { item: MenuItemGroup }) {
  const drawerOpen = useAppStore((state) => state.drawerOpen);

  const navCollapse = item.children.map((menuItem) => (
    <NavItem key={menuItem.id} item={menuItem} level={1} />
  ));

  return (
    <List
      subheader={
        item.title &&
        drawerOpen && (
          <Box sx={{ pl: 2.5, pt: 1.5, pb: 0.75 }}>
            <Typography
              variant="caption"
              sx={{
                color: "#64748B",
                fontWeight: 600,
                fontSize: "0.68rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              {item.title}
            </Typography>
          </Box>
        )
      }
      sx={{ mb: drawerOpen ? 0.5 : 0, py: 0, zIndex: 0 }}
    >
      {navCollapse}
    </List>
  );
}

export default NavGroup;

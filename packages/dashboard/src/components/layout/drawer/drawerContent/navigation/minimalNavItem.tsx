import { SvgIconComponent } from "@mui/icons-material";
import {
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Typography,
} from "@mui/material";
// material-ui
import Link from "next/link";
import { useRouter } from "next/router";

import { useAppStore } from "../../../../../lib/appStore";
// project import
import { MenuItem } from "../../../../menuItems/types";

// ==============================|| NAVIGATION - LIST ITEM ||============================== //

function MinimalNavItem({ item, level }: { level: number; item: MenuItem }) {
  // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
  const Icon = item.icon as SvgIconComponent;
  const path = useRouter();
  const isSelected = item.url === path.asPath;
  const drawerOpen = useAppStore((state) => state.drawerOpen);
  const description = item.disabled
    ? `Coming Soon: ${item.description}`
    : item.description;

  return (
    <Tooltip title={description} placement="right" arrow>
      <span>
        <ListItemButton
          href={item.url}
          disabled={item.disabled}
          target={item.external ? "_blank" : "_self"}
          component={item.external ? "a" : Link}
          selected={isSelected}
          sx={{
            borderRadius: "10px",
            paddingX: 1,
            paddingY: 0.65,
            ml: level * 1.5,
            color: isSelected ? "#0B0E11" : "#9CA3AF",
            bgcolor: isSelected ? "#B4F82B" : "transparent",
            "&:hover": {
              bgcolor: isSelected ? "#A3E635" : "rgba(255,255,255,0.06)",
              color: isSelected ? "#0B0E11" : "#FFFFFF",
            },
          }}
        >
          <ListItemIcon sx={{ color: "inherit", minWidth: 28 }}>
            <Icon sx={{ fontSize: "1rem" }} />
          </ListItemIcon>
          {(drawerOpen || level !== 1) && (
            <ListItemText
              primary={
                <Typography
                  variant="body2"
                  sx={{ fontWeight: isSelected ? 700 : 500, color: "inherit" }}
                >
                  {item.title}
                </Typography>
              }
            />
          )}
        </ListItemButton>
      </span>
    </Tooltip>
  );
}

export default MinimalNavItem;

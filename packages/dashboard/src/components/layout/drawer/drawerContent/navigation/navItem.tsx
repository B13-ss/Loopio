import {
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";

import { useAppStore } from "../../../../../lib/appStore";
import { openLoopioAi } from "../../../../loopio/LoopioAiAssistant";
import { MenuItem } from "../../../../menuItems/types";

// ==============================|| NAVIGATION - LIST ITEM ||============================== //

function NavItem({ item, level }: { level: number; item: MenuItem }) {
  const Icon = item.icon;
  const path = useRouter();
  const isAiTrigger = item.url === "#ai-assistant";
  const currentPath = path.asPath.split("?")[0] || "/";
  const isSelected =
    !isAiTrigger &&
    (item.url === "/"
      ? currentPath === "/" || currentPath === "/dashboard"
      : currentPath === item.url || currentPath.startsWith(`${item.url}/`));
  const drawerOpen = useAppStore((state) => state.drawerOpen);
  const description = item.disabled
    ? `Coming Soon: ${item.description}`
    : item.description;

  const buttonProps = isAiTrigger
    ? {
        onClick: () => openLoopioAi("general"),
      }
    : {
        href: item.url,
        target: item.external ? "_blank" : "_self",
        component: item.external ? "a" : Link,
      };

  return (
    <Tooltip title={drawerOpen ? "" : description} placement="right" arrow>
      <span>
        <ListItemButton
          {...buttonProps}
          disabled={item.disabled}
          selected={isSelected}
          sx={{
            zIndex: 1201,
            mx: drawerOpen ? 1.5 : 0.75,
            my: 0.35,
            borderRadius: "12px",
            pl: drawerOpen ? 1.75 : 1.25,
            pr: drawerOpen ? 1.5 : 1.25,
            py: drawerOpen ? 1 : 1.1,
            justifyContent: drawerOpen ? "flex-start" : "center",
            color: isSelected ? "#0B0E11" : "#9CA3AF",
            background: isSelected
              ? "linear-gradient(90deg, #B4F82B 0%, #9EE800 100%)"
              : "transparent",
            boxShadow: isSelected
              ? "0 6px 20px -4px rgba(180, 248, 43, 0.38)"
              : "none",
            transition: "all 0.16s ease",
            "&:hover": {
              bgcolor: isSelected
                ? "#B4F82B"
                : "rgba(255, 255, 255, 0.06)",
              color: isSelected ? "#0B0E11" : "#FFFFFF",
            },
            "&.Mui-selected": {
              background: "linear-gradient(90deg, #B4F82B 0%, #9EE800 100%)",
              color: "#0B0E11",
              "&:hover": {
                background: "linear-gradient(90deg, #B4F82B 0%, #A3E635 100%)",
                color: "#0B0E11",
              },
            },
          }}
        >
          <ListItemIcon
            sx={{
              fontSize: drawerOpen ? "1.1rem" : "1.25rem",
              minWidth: drawerOpen ? 34 : 0,
              color: "inherit",
              justifyContent: "center",
              "& svg": {
                fontSize: "1.2rem",
              },
            }}
          >
            <Icon />
          </ListItemIcon>

          {(drawerOpen || level !== 1) && (
            <ListItemText
              primary={
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: isSelected ? 700 : 500,
                    fontSize: "0.86rem",
                    color: "inherit",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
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

export default NavItem;

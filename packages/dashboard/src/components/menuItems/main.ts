import {
  AutoAwesomeOutlined,
  BarChartOutlined,
  BoltOutlined,
  BookOutlined,
  CampaignOutlined,
  ContactSupportOutlined,
  DashboardOutlined,
  GroupsOutlined,
  InboxOutlined,
  LanOutlined,
  ManageAccountsOutlined,
  PeopleOutlined,
  PersonOutlined,
  SettingsOutlined,
} from "@mui/icons-material";

import { MenuItemGroup } from "./types";

// ==============================|| MENU ITEMS ||============================== //

const menuItems: { items: MenuItemGroup[] } = {
  items: [
    {
      id: "main",
      title: "",
      type: "group",
      children: [
        {
          id: "dashboard",
          title: "Dashboard",
          type: "item",
          url: "/",
          icon: DashboardOutlined,
          description: "Overview of customers, campaigns, and performance.",
        },
        {
          id: "broadcasts",
          title: "Campaigns",
          type: "item",
          url: "/broadcasts",
          icon: CampaignOutlined,
          description: "Broadcast campaigns and one-off messages to customers.",
        },
        {
          id: "journeys",
          title: "Automations",
          type: "item",
          url: "/journeys",
          icon: LanOutlined,
          description: "Build and edit visual customer journeys.",
        },
        {
          id: "people",
          title: "Customers",
          type: "item",
          url: "/users",
          icon: PersonOutlined,
          description: "View customer profiles and activity histories.",
        },
        {
          id: "analysis",
          title: "Analytics",
          type: "item",
          url: "/analysis/overview",
          icon: BarChartOutlined,
          description: "Analyze engagement metrics across your workspace.",
        },
        {
          id: "ai-assistant",
          title: "AI Assistant",
          type: "item",
          url: "#ai-assistant",
          icon: AutoAwesomeOutlined,
          description: "Draft copy, optimize campaigns, and design journeys.",
        },
        {
          id: "settings",
          title: "Settings",
          type: "item",
          url: "/settings",
          icon: SettingsOutlined,
          description: "Configure workspace keys, channels, and integrations.",
        },
      ],
    },
    {
      id: "workspace",
      title: "Studio",
      type: "group",
      children: [
        {
          id: "messages",
          title: "Templates",
          type: "item",
          url: "/templates",
          icon: BookOutlined,
          description: "View, create, and edit email and SMS templates.",
        },
        {
          id: "deliveries",
          title: "Deliveries",
          type: "item",
          url: "/deliveries",
          icon: InboxOutlined,
          description: "See which messages were delivered to which users.",
        },
        {
          id: "segments",
          title: "Segments",
          type: "item",
          url: "/segments",
          icon: GroupsOutlined,
          description: "View, create, and edit audience segments.",
        },
        {
          id: "user-properties",
          title: "Properties",
          type: "item",
          url: "/user-properties",
          icon: ManageAccountsOutlined,
          description:
            "Manage properties recorded and computed for customers.",
        },
        {
          id: "subscription-groups",
          title: "Subscriptions",
          type: "item",
          url: "/subscription-groups",
          icon: PeopleOutlined,
          description: "Manage customer subscription groups.",
        },
        {
          id: "events",
          title: "Events",
          type: "item",
          url: "/events",
          icon: BoltOutlined,
          description: "Inspect incoming customer events.",
        },
        {
          id: "contact",
          title: "Support",
          type: "item",
          url: "/contact",
          icon: ContactSupportOutlined,
          description: "Loopio support and contact details.",
        },
      ],
    },
  ],
};

export default menuItems;

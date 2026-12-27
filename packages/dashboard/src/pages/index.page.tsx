import AutoAwesomeOutlined from "@mui/icons-material/AutoAwesomeOutlined";
import GroupsOutlined from "@mui/icons-material/GroupsOutlined";
import InsightsOutlined from "@mui/icons-material/InsightsOutlined";
import RouteOutlined from "@mui/icons-material/RouteOutlined";
import CampaignOutlined from "@mui/icons-material/CampaignOutlined";
import { Box, Button, Card, CardContent, Grid, Stack, Typography } from "@mui/material";
import Link from "next/link";
import React from "react";

import { AnalysisChart } from "../components/analysisChart";
import DashboardContent from "../components/dashboardContent";
import { openLoopioAi } from "../components/loopio/LoopioAiAssistant";
import { addInitialStateToProps } from "../lib/addInitialStateToProps";
import { requestContext } from "../lib/requestContext";
import { useUsersCountQuery } from "../lib/useUsersCountQuery";
import { GetServerSideProps } from "next";
import { PropsWithInitialState } from "../lib/types";

export const getServerSideProps: GetServerSideProps<PropsWithInitialState> =
  requestContext(async (_ctx, dfContext) => ({
    props: addInitialStateToProps({ props: {}, dfContext }),
  }));

const actions = [
  { title: "Create a campaign", description: "Build and send a targeted broadcast.", href: "/broadcasts", icon: CampaignOutlined },
  { title: "Automate a journey", description: "Design behavior-based customer flows.", href: "/journeys", icon: RouteOutlined },
  { title: "Explore customers", description: "Inspect profiles, events, and segments.", href: "/users", icon: GroupsOutlined },
];

function MetricCard({ title, value, caption, icon: Icon }: { title: string; value: string; caption: string; icon: React.ElementType }) {
  return (
    <Card elevation={0} sx={{ height: "100%", border: "1px solid #E7EBEF", borderRadius: 3, bgcolor: "#fff" }}>
      <CardContent sx={{ p: 2.5 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" mb={2}>
          <Typography color="text.secondary" fontSize={13} fontWeight={600}>{title}</Typography>
          <Box sx={{ width: 36, height: 36, borderRadius: 2, display: "grid", placeItems: "center", bgcolor: "#F0F9DC", color: "#4D7C0F" }}><Icon fontSize="small" /></Box>
        </Stack>
        <Typography variant="h4" fontWeight={750} color="#101418">{value}</Typography>
        <Typography color="text.secondary" fontSize={12} mt={0.5}>{caption}</Typography>
      </CardContent>
    </Card>
  );
}

export default function LoopioDashboardPage() {
  const customers = useUsersCountQuery(undefined, { staleTime: 30_000 });
  const customerValue = customers.isLoading ? "…" : customers.isError ? "Unavailable" : (customers.data ?? 0).toLocaleString();

  return (
    <DashboardContent>
      <Box sx={{ width: "100%", p: { xs: 2, md: 3 }, bgcolor: "#F7F9F8", minHeight: "100%" }}>
        <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ sm: "center" }} justifyContent="space-between" spacing={2} mb={3}>
          <Box>
            <Typography variant="h4" fontWeight={800} letterSpacing="-0.04em" color="#101418">Your growth, connected.</Typography>
            <Typography color="text.secondary" mt={0.5}>A live view of your customer engagement workspace.</Typography>
          </Box>
          <Button onClick={() => openLoopioAi("general")} startIcon={<AutoAwesomeOutlined />} variant="contained" sx={{ bgcolor: "#B4F82B", color: "#101418", fontWeight: 750, px: 2.5, py: 1.2, boxShadow: "none", "&:hover": { bgcolor: "#A5E923", boxShadow: "none" } }}>Ask Loopio AI</Button>
        </Stack>

        <Grid container spacing={2} mb={3}>
          <Grid item xs={12} sm={6} md={4}>
            <MetricCard title="CUSTOMERS" value={customerValue} caption={customers.isError ? "Could not load live customer count" : "Live count from your workspace"} icon={GroupsOutlined} />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <MetricCard title="CAMPAIGNS" value="—" caption="Connect campaign activity to display this metric" icon={CampaignOutlined} />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <MetricCard title="AUTOMATED JOURNEYS" value="—" caption="Live journey metrics will appear here" icon={RouteOutlined} />
          </Grid>
        </Grid>

        <Card elevation={0} sx={{ border: "1px solid #E7EBEF", borderRadius: 3, mb: 3, overflow: "hidden" }}>
          <CardContent sx={{ p: { xs: 2, md: 3 } }}>
            <Stack direction="row" alignItems="center" spacing={1} mb={2}>
              <InsightsOutlined sx={{ color: "#65A30D" }} />
              <Typography fontWeight={750} color="#101418">Campaign performance</Typography>
            </Stack>
            <Typography color="text.secondary" fontSize={13} mb={2}>Analytics are loaded from the connected backend. No sample metrics are presented as real results.</Typography>
            <Box sx={{ minHeight: 280 }}><AnalysisChart /></Box>
          </CardContent>
        </Card>

        <Typography fontWeight={750} color="#101418" mb={1.5}>Move your growth forward</Typography>
        <Grid container spacing={2}>
          {actions.map(({ title, description, href, icon: Icon }) => (
            <Grid item xs={12} md={4} key={href}>
              <Card component={Link} href={href} elevation={0} sx={{ display: "block", height: "100%", textDecoration: "none", color: "inherit", border: "1px solid #E7EBEF", borderRadius: 3, transition: "transform .18s ease, border-color .18s ease", "&:hover": { transform: "translateY(-2px)", borderColor: "#B4F82B" } }}>
                <CardContent sx={{ p: 2.5 }}>
                  <Box sx={{ width: 40, height: 40, borderRadius: 2, display: "grid", placeItems: "center", bgcolor: "#F0F9DC", color: "#4D7C0F", mb: 2 }}><Icon /></Box>
                  <Typography fontWeight={750}>{title}</Typography>
                  <Typography color="text.secondary" fontSize={13} mt={0.5}>{description}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </DashboardContent>
  );
}

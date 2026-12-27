import { ArrowForwardOutlined, AutoAwesomeOutlined } from "@mui/icons-material";
import { Box, Button, Stack, Typography } from "@mui/material";

import { openLoopioAi } from "../../../loopio/LoopioAiAssistant";

function NavCard() {
  return (
    <Box
      sx={{
        mx: 2,
        my: 2.5,
        p: 2.25,
        borderRadius: "16px",
        position: "relative",
        overflow: "hidden",
        bgcolor: "#11161C",
        border: "1px solid rgba(180, 248, 43, 0.18)",
        backgroundImage:
          "radial-gradient(circle at 90% 100%, rgba(180, 248, 43, 0.22) 0%, rgba(17, 22, 28, 0) 62%)",
      }}
    >
      <Stack spacing={1.5} sx={{ position: "relative", zIndex: 1 }}>
        <Box
          sx={{
            width: 30,
            height: 30,
            borderRadius: "9px",
            bgcolor: "rgba(180, 248, 43, 0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#B4F82B",
          }}
        >
          <AutoAwesomeOutlined sx={{ fontSize: 18 }} />
        </Box>
        <Typography
          sx={{
            color: "#FFFFFF",
            fontWeight: 600,
            fontSize: "0.86rem",
            lineHeight: 1.35,
            whiteSpace: "normal",
          }}
        >
          Grow smarter with Loopio AI
        </Typography>
        <Button
          fullWidth
          size="small"
          endIcon={<ArrowForwardOutlined sx={{ fontSize: 14 }} />}
          onClick={() => openLoopioAi("optimize")}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.78rem",
            borderRadius: "10px",
            py: 0.75,
            bgcolor: "rgba(255,255,255,0.08)",
            color: "#FFFFFF",
            border: "1px solid rgba(255,255,255,0.12)",
            "&:hover": {
              bgcolor: "#B4F82B",
              color: "#0B0E11",
              borderColor: "#B4F82B",
            },
          }}
        >
          Open Assistant
        </Button>
      </Stack>
    </Box>
  );
}

export default NavCard;

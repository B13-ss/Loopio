import {
  AutoAwesomeOutlined,
  CheckOutlined,
  CloseOutlined,
  ContentCopyOutlined,
  EmailOutlined,
  RouteOutlined,
  SendRounded,
  TrendingUpOutlined,
} from "@mui/icons-material";
import {
  Box,
  Button,
  CircularProgress,
  Drawer,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";

export type AiMode = "email" | "optimize" | "journey" | "general";

interface JourneyStepSuggestion {
  type: "trigger" | "action" | "delay" | "condition";
  title: string;
  description: string;
}

interface AiMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  mode?: AiMode;
  provider?: string;
  subjectLine?: string;
  emailBody?: string;
  journeySteps?: JourneyStepSuggestion[];
}

export function openLoopioAi(mode: AiMode = "general", prefillPrompt?: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("loopio-ai:open", { detail: { mode, prefillPrompt } }),
    );
  }
}

const MODE_OPTIONS: Array<{
  id: AiMode;
  label: string;
  icon: React.ReactNode;
  placeholder: string;
  sample: string;
}> = [
  {
    id: "optimize",
    label: "Optimize",
    icon: <TrendingUpOutlined sx={{ fontSize: 16 }} />,
    placeholder: "Ask how to improve open rates, timing, or segmentation...",
    sample: "Suggest next best actions to increase our welcome campaign open rate",
  },
  {
    id: "email",
    label: "Email Copy",
    icon: <EmailOutlined sx={{ fontSize: 16 }} />,
    placeholder: "Describe the email you want to write...",
    sample: "Write a warm onboarding email highlighting quick setup and live analytics",
  },
  {
    id: "journey",
    label: "Build Journey",
    icon: <RouteOutlined sx={{ fontSize: 16 }} />,
    placeholder: "Describe a customer journey to automate...",
    sample: "Create a 5-step SaaS trial conversion journey with email, 3-day wait, and SMS",
  },
];

const STEP_COLOR: Record<JourneyStepSuggestion["type"], string> = {
  trigger: "#0B0E11",
  action: "#65A30D",
  delay: "#D97706",
  condition: "#4F46E5",
};

export function LoopioAiDrawer({
  defaultContext,
}: {
  defaultContext?: string;
}) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<AiMode>("optimize");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<AiMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      mode: "general",
      text: "I can help draft email copy, explore campaign optimization ideas, and plan customer journeys. Responses are labeled when running in preview mode.",
    },
  ]);

  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<{
        mode?: AiMode;
        prefillPrompt?: string;
      }>;
      if (custom.detail?.mode) {
        setMode(custom.detail.mode);
      }
      if (custom.detail?.prefillPrompt) {
        setInput(custom.detail.prefillPrompt);
      }
      setOpen(true);
    };
    window.addEventListener("loopio-ai:open", handler);
    return () => window.removeEventListener("loopio-ai:open", handler);
  }, []);

  const sendPrompt = async (promptOverride?: string) => {
    const prompt = (promptOverride ?? input).trim();
    if (!prompt || loading) return;

    const userMsg: AiMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: prompt,
      mode,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/dashboard/api/ai/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          mode,
          context: defaultContext,
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        provider?: string;
        subjectLine?: string;
        emailBody?: string;
        journeySteps?: JourneyStepSuggestion[];
        error?: string;
      };
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: data.reply || data.error || "Unable to generate a response.",
          provider: data.provider,
          subjectLine: data.subjectLine,
          emailBody: data.emailBody,
          journeySteps: data.journeySteps,
          mode,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          text: "Could not reach the Loopio AI endpoint right now. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => undefined);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const activeMode =
    MODE_OPTIONS.find((opt) => opt.id === mode) ?? MODE_OPTIONS[0]!;

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={() => setOpen(false)}
      PaperProps={{
        sx: {
          width: { xs: "100%", sm: 420 },
          bgcolor: "#FFFFFF",
          borderLeft: "1px solid #E5E7EB",
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: 2.5,
          py: 2,
          bgcolor: "#0B0E11",
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Stack direction="row" spacing={1.25} alignItems="center">
          <Box
            sx={{
              width: 34,
              height: 34,
              borderRadius: "10px",
              background: "linear-gradient(135deg, #B4F82B 0%, #7ED321 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0B0E11",
            }}
          >
            <AutoAwesomeOutlined sx={{ fontSize: 20 }} />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", lineHeight: 1.2 }}>
              Loopio AI Assistant
            </Typography>
            <Stack direction="row" spacing={0.6} alignItems="center">
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  bgcolor: "#B4F82B",
                }}
              />
              <Typography sx={{ fontSize: "0.72rem", color: "#9CA3AF" }}>
                AI workspace · Copy, Optimization & Journeys
              </Typography>
            </Stack>
          </Box>
        </Stack>
        <IconButton onClick={() => setOpen(false)} sx={{ color: "#9CA3AF" }}>
          <CloseOutlined />
        </IconButton>
      </Box>

      {/* Mode Selector */}
      <Stack
        direction="row"
        spacing={1}
        sx={{ px: 2, py: 1.5, borderBottom: "1px solid #EEF2F5", bgcolor: "#F8FAFC" }}
      >
        {MODE_OPTIONS.map((opt) => {
          const active = mode === opt.id;
          return (
            <Button
              key={opt.id}
              size="small"
              startIcon={opt.icon}
              onClick={() => setMode(opt.id)}
              sx={{
                flex: 1,
                borderRadius: "10px",
                textTransform: "none",
                fontWeight: 600,
                fontSize: "0.75rem",
                py: 0.7,
                bgcolor: active ? "#0B0E11" : "#FFFFFF",
                color: active ? "#B4F82B" : "#475569",
                border: `1px solid ${active ? "#0B0E11" : "#E2E8F0"}`,
                "&:hover": {
                  bgcolor: active ? "#181F26" : "#F1F5F9",
                },
              }}
            >
              {opt.label}
            </Button>
          );
        })}
      </Stack>

      {/* Messages */}
      <Box sx={{ flex: 1, overflowY: "auto", px: 2.5, py: 2, bgcolor: "#F8FAFC" }}>
        <Stack spacing={2}>
          {messages.map((msg) => (
            <Box
              key={msg.id}
              sx={{
                alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                maxWidth: "92%",
                bgcolor: msg.role === "user" ? "#0B0E11" : "#FFFFFF",
                color: msg.role === "user" ? "#FFFFFF" : "#1E293B",
                border: msg.role === "assistant" ? "1px solid #E5E7EB" : "none",
                borderRadius: "14px",
                p: 1.75,
                boxShadow:
                  msg.role === "assistant"
                    ? "0 2px 8px rgba(11,14,17,0.04)"
                    : "none",
              }}
            >
              <Typography
                sx={{
                  fontSize: "0.82rem",
                  lineHeight: 1.55,
                  whiteSpace: "pre-wrap",
                }}
              >
                {msg.text}
              </Typography>

              {msg.journeySteps && msg.journeySteps.length > 0 && (
                <Stack spacing={0.8} sx={{ mt: 1.5 }}>
                  {msg.journeySteps.map((step, idx) => (
                    <Box
                      key={`${msg.id}-step-${idx}`}
                      sx={{
                        p: 1,
                        borderRadius: "10px",
                        bgcolor: "#F8FAFC",
                        border: "1px solid #E2E8F0",
                        borderLeft: `3px solid ${STEP_COLOR[step.type]}`,
                      }}
                    >
                      <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#0B0E11" }}>
                        {step.title}
                      </Typography>
                      <Typography sx={{ fontSize: "0.7rem", color: "#64748B" }}>
                        {step.description}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              )}

              {msg.role === "assistant" && msg.id !== "welcome" && (
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mt: 1.25, pt: 1, borderTop: "1px solid #F1F5F9" }}
                >
                  <Typography sx={{ fontSize: "0.68rem", color: "#94A3B8" }}>
                    {msg.provider === "loopio-preview"
                      ? "Preview mode (add LLM API key for live generation)"
                      : `Powered by ${msg.provider}`}
                  </Typography>
                  <Button
                    size="small"
                    startIcon={
                      copiedId === msg.id ? (
                        <CheckOutlined sx={{ fontSize: 13 }} />
                      ) : (
                        <ContentCopyOutlined sx={{ fontSize: 13 }} />
                      )
                    }
                    onClick={() => handleCopy(msg.id, msg.text)}
                    sx={{
                      textTransform: "none",
                      fontSize: "0.7rem",
                      color: "#475569",
                      minWidth: 0,
                      px: 0.75,
                    }}
                  >
                    {copiedId === msg.id ? "Copied" : "Copy"}
                  </Button>
                </Stack>
              )}
            </Box>
          ))}
          {loading && (
            <Stack direction="row" spacing={1} alignItems="center" sx={{ px: 1 }}>
              <CircularProgress size={16} sx={{ color: "#65A30D" }} />
              <Typography sx={{ fontSize: "0.78rem", color: "#64748B" }}>
                Loopio AI is thinking...
              </Typography>
            </Stack>
          )}
        </Stack>
      </Box>

      {/* Quick prompt + Input */}
      <Box sx={{ p: 2, borderTop: "1px solid #E5E7EB", bgcolor: "#FFFFFF" }}>
        <Button
          size="small"
          onClick={() => sendPrompt(activeMode.sample)}
          sx={{
            mb: 1.25,
            textTransform: "none",
            fontSize: "0.72rem",
            color: "#3F6212",
            bgcolor: "#ECFCCB",
            borderRadius: "8px",
            px: 1.25,
            py: 0.5,
            "&:hover": { bgcolor: "#D9F99D" },
          }}
        >
          Try: “{activeMode.sample}”
        </Button>
        <Stack direction="row" spacing={1} alignItems="flex-end">
          <TextField
            fullWidth
            multiline
            maxRows={3}
            size="small"
            placeholder={activeMode.placeholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendPrompt();
              }
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                bgcolor: "#F8FAFC",
                fontSize: "0.84rem",
              },
            }}
          />
          <IconButton
            onClick={() => sendPrompt()}
            disabled={loading || !input.trim()}
            sx={{
              bgcolor: "#B4F82B",
              color: "#0B0E11",
              borderRadius: "12px",
              width: 40,
              height: 40,
              "&:hover": { bgcolor: "#A3E635" },
              "&.Mui-disabled": { bgcolor: "#E2E8F0", color: "#94A3B8" },
            }}
          >
            <SendRounded sx={{ fontSize: 18 }} />
          </IconButton>
        </Stack>
      </Box>
    </Drawer>
  );
}

export default LoopioAiDrawer;

import { Box, Typography } from "@mui/material";
import React from "react";

interface LoopioLogoProps {
  variant?: "full" | "icon";
  theme?: "dark" | "light";
  size?: number;
  showTagline?: boolean;
}

export function LoopioIcon({ size = 32 }: { size?: number }) {
  const gradId = `loopio-grad-${size}`;
  const shadeId = `loopio-shade-${size}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", flexShrink: 0 }}
      aria-label="Loopio icon"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="8"
          y1="8"
          x2="56"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#D4FF4F" />
          <stop offset="50%" stopColor="#B4F82B" />
          <stop offset="100%" stopColor="#7ED321" />
        </linearGradient>
        <linearGradient
          id={shadeId}
          x1="28"
          y1="14"
          x2="38"
          y2="52"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#4D7C0F" />
          <stop offset="48%" stopColor="#A3E635" />
          <stop offset="100%" stopColor="#B4F82B" />
        </linearGradient>
      </defs>
      {/* Interlocking geometric loop mark matching Loopio brand */}
      <path
        d="M17 15h11a5.5 5.5 0 0 1 5.5 5.5v22a5.5 5.5 0 0 0 5.5 5.5h8a5.5 5.5 0 0 0 5.5-5.5V31a5.5 5.5 0 0 0-5.5-5.5H36"
        stroke={`url(#${gradId})`}
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.5 38.5H17A5.5 5.5 0 0 1 11.5 33V20.5A5.5 5.5 0 0 1 17 15h11a5.5 5.5 0 0 1 5.5 5.5V33"
        stroke={`url(#${shadeId})`}
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function LoopioLogo({
  variant = "full",
  theme = "dark",
  size = 30,
  showTagline = false,
}: LoopioLogoProps) {
  if (variant === "icon") {
    return <LoopioIcon size={size} />;
  }

  const textColor = theme === "dark" ? "#FFFFFF" : "#0B0E11";
  const taglineColor = theme === "dark" ? "#9CA3AF" : "#4B5563";

  return (
    <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.25 }}>
      <LoopioIcon size={size} />
      <Box sx={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <Box sx={{ display: "inline-flex", alignItems: "center" }}>
          <Typography
            component="span"
            sx={{
              fontFamily: "Inter, system-ui, -apple-system, sans-serif",
              fontWeight: 700,
              fontSize: Math.round(size * 0.62),
              letterSpacing: "0.08em",
              color: textColor,
              lineHeight: 1,
            }}
          >
            LOOPI
          </Typography>
          {/* Signature O with neon-lime accent arc */}
          <svg
            width={Math.round(size * 0.56)}
            height={Math.round(size * 0.56)}
            viewBox="0 0 24 24"
            fill="none"
            style={{ marginLeft: 1, display: "block" }}
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="8.4"
              stroke={textColor}
              strokeWidth="3.2"
            />
            <path
              d="M12 3.6a8.4 8.4 0 0 1 8.4 8.4"
              stroke="#B4F82B"
              strokeWidth="3.4"
              strokeLinecap="butt"
            />
          </svg>
        </Box>
        {showTagline && (
          <Typography
            component="span"
            sx={{
              fontSize: "0.62rem",
              mt: 0.4,
              color: taglineColor,
              letterSpacing: "0.01em",
              fontWeight: 500,
            }}
          >
            Intelligent Connections.{" "}
            <Box component="span" sx={{ color: "#B4F82B", fontWeight: 600 }}>
              Meaningful Growth.
            </Box>
          </Typography>
        )}
      </Box>
    </Box>
  );
}

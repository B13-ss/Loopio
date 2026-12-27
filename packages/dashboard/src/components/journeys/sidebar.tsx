import {
  AutoAwesomeOutlined,
  ExpandLess,
  ExpandMore,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Collapse,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import {
  JourneyNodeType,
  JourneyUiBodyNodeTypeProps,
} from "isomorphic-lib/src/types";
import React, { useMemo, useState } from "react";

import { useAppStorePick } from "../../lib/appStore";
import { useSegmentsQuery } from "../../lib/useSegmentsQuery";
import { getWarningStyles } from "../../lib/warningTheme";
import { openLoopioAi } from "../loopio/LoopioAiAssistant";
import { getGlobalJourneyErrors } from "./globalJourneyErrors";
import journeyNodeLabel from "./journeyNodeLabel";
import { journeyNodeIcon } from "./nodeTypes/journeyNode";

interface PaletteSection {
  id: string;
  label: string;
  types: JourneyUiBodyNodeTypeProps["type"][];
  iconBg: string;
  iconColor: string;
}

const PALETTE_SECTIONS: PaletteSection[] = [
  {
    id: "actions",
    label: "ACTIONS",
    types: [JourneyNodeType.MessageNode],
    iconBg: "#EFF6FF",
    iconColor: "#2563EB",
  },
  {
    id: "delay",
    label: "DELAY",
    types: [JourneyNodeType.DelayNode, JourneyNodeType.WaitForNode],
    iconBg: "#FEF3C7",
    iconColor: "#D97706",
  },
  {
    id: "conditions",
    label: "CONDITIONS",
    types: [JourneyNodeType.SegmentSplitNode, JourneyNodeType.RandomCohortNode],
    iconBg: "#ECFCCB",
    iconColor: "#4D7C0F",
  },
];

function Sidebar() {
  const theme = useTheme();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    actions: true,
    delay: true,
    conditions: true,
  });
  const { setDraggedComponentType, journeyNodes, viewDraft } = useAppStorePick([
    "setDraggedComponentType",
    "journeyNodes",
    "viewDraft",
  ]);
  const { data: segmentsResult } = useSegmentsQuery({
    resourceType: "Declarative",
  });

  const globalErrors = useMemo(() => {
    if (!segmentsResult) {
      return [];
    }
    return Array.from(
      getGlobalJourneyErrors({
        nodes: journeyNodes,
        segments: segmentsResult.segments,
      }).values(),
    );
  }, [journeyNodes, segmentsResult]);

  const onDragStart =
    ({ nodeType }: { nodeType: JourneyUiBodyNodeTypeProps["type"] }) =>
    () => {
      setDraggedComponentType(nodeType);
    };

  const onDragEnd = () => {
    setDraggedComponentType(null);
  };

  const toggleSection = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <Stack spacing={1.5} sx={{ width: 264 }}>
      <Box
        sx={{
          bgcolor: "#FFFFFF",
          border: "1px solid #E2E8F0",
          borderRadius: "16px",
          boxShadow: "0 6px 20px rgba(11, 14, 17, 0.06)",
          p: 1.75,
        }}
      >
        <Stack spacing={1.5}>
          {PALETTE_SECTIONS.map((section) => {
            const isOpen = expanded[section.id] ?? true;
            return (
              <Box key={section.id}>
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  onClick={() => toggleSection(section.id)}
                  sx={{
                    px: 0.5,
                    py: 0.5,
                    cursor: "pointer",
                    userSelect: "none",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: "#64748B",
                    }}
                  >
                    {section.label}
                  </Typography>
                  {isOpen ? (
                    <ExpandLess sx={{ fontSize: 16, color: "#94A3B8" }} />
                  ) : (
                    <ExpandMore sx={{ fontSize: 16, color: "#94A3B8" }} />
                  )}
                </Stack>
                <Collapse in={isOpen}>
                  <Stack spacing={0.85} sx={{ mt: 0.5 }}>
                    {section.types.map((t) => {
                      const Icon = journeyNodeIcon(t);
                      const isDisabled = !viewDraft;
                      return (
                        <Stack
                          key={t}
                          direction="row"
                          alignItems="center"
                          spacing={1.25}
                          onDragStart={onDragStart({ nodeType: t })}
                          onDragEnd={onDragEnd}
                          draggable={!isDisabled}
                          sx={{
                            cursor: isDisabled ? "default" : "grab",
                            bgcolor: isDisabled ? "#F1F5F9" : "#FFFFFF",
                            color: isDisabled ? "#94A3B8" : "#0F172A",
                            borderRadius: "10px",
                            border: "1px solid #E5E7EB",
                            px: 1.25,
                            py: 1,
                            fontSize: "0.82rem",
                            fontWeight: 600,
                            pointerEvents: isDisabled ? "none" : "auto",
                            boxShadow: "0 1px 3px rgba(11,14,17,0.03)",
                            transition: "all 0.14s ease",
                            ":active": {
                              cursor: isDisabled ? "default" : "grabbing",
                            },
                            ":hover": {
                              borderColor: isDisabled ? "#E5E7EB" : "#94A3B8",
                              boxShadow: isDisabled
                                ? "none"
                                : "0 4px 12px rgba(11,14,17,0.07)",
                              transform: isDisabled ? "none" : "translateY(-1px)",
                            },
                          }}
                        >
                          <Box
                            sx={{
                              width: 28,
                              height: 28,
                              borderRadius: "8px",
                              bgcolor: section.iconBg,
                              color: section.iconColor,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <Icon sx={{ fontSize: 16 }} />
                          </Box>
                          <Box sx={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {journeyNodeLabel(t)}
                          </Box>
                        </Stack>
                      );
                    })}
                  </Stack>
                </Collapse>
              </Box>
            );
          })}

          <Button
            onClick={() => openLoopioAi("journey")}
            startIcon={<AutoAwesomeOutlined sx={{ fontSize: 16 }} />}
            fullWidth
            sx={{
              mt: 0.5,
              borderRadius: "10px",
              textTransform: "none",
              fontWeight: 700,
              fontSize: "0.78rem",
              py: 0.85,
              bgcolor: "#0B0E11",
              color: "#B4F82B",
              "&:hover": { bgcolor: "#1A2128" },
            }}
          >
            AI Journey Architect
          </Button>
        </Stack>
      </Box>

      {globalErrors.length > 0 && (
        <Typography
          sx={{
            ...getWarningStyles(theme),
            p: 1.25,
            borderRadius: "12px",
            fontSize: "0.78rem",
          }}
        >
          There is an issue with this journey. Please fix it before proceeding.
          <br />
          {globalErrors.map((e) => (
            <React.Fragment key={e}>
              &#x2022; {e}
              <br />
            </React.Fragment>
          ))}
        </Typography>
      )}
    </Stack>
  );
}

export default Sidebar;

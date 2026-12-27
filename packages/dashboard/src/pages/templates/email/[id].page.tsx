import { AutoAwesomeOutlined } from "@mui/icons-material";
import { Box, Button, Stack, Typography } from "@mui/material";
import { schemaValidateWithErr } from "isomorphic-lib/src/resultHandling/schemaValidation";
import {
  EmailContentsType,
  EmailContentsTypeEnum,
} from "isomorphic-lib/src/types";
import { GetServerSideProps } from "next";
import { useRouter } from "next/router";
import React from "react";
import { validate } from "uuid";

import { openLoopioAi } from "../../../components/loopio/LoopioAiAssistant";
import EmailEditor from "../../../components/messages/emailEditor";
import TemplatePageContent from "../../../components/messages/templatePageContent";
import { addInitialStateToProps } from "../../../lib/addInitialStateToProps";
import { useAppStorePick } from "../../../lib/appStore";
import { serveEmailTemplate } from "../../../lib/messaging";
import { requestContext } from "../../../lib/requestContext";
import { PropsWithInitialState } from "../../../lib/types";

export const getServerSideProps: GetServerSideProps<PropsWithInitialState> =
  requestContext(async (ctx, dfContext) => {
    const templateId = ctx.params?.id;
    if (typeof templateId !== "string" || !validate(templateId)) {
      return {
        notFound: true,
      };
    }
    let defaultName: string | undefined;
    if (typeof ctx.query.name === "string") {
      defaultName = ctx.query.name;
    }
    const emailContentsType = schemaValidateWithErr(
      ctx.query.emailContentType,
      EmailContentsTypeEnum,
    ).unwrapOr(EmailContentsType.Code);

    const serverInitialState = await serveEmailTemplate({
      workspaceId: dfContext.workspace.id,
      messageTemplateId: templateId,
      emailContentsType,
      defaultName,
    });

    // for some reason, new messages are not being merged into existing
    return {
      props: addInitialStateToProps({
        dfContext,
        serverInitialState,
        props: {},
      }),
    };
  });

export default function MessageEditor() {
  const router = useRouter();
  const { member } = useAppStorePick(["member"]);

  const messageId =
    typeof router.query.id === "string" ? router.query.id : null;

  if (!messageId) {
    return null;
  }
  return (
    <TemplatePageContent>
      <Stack sx={{ width: "100%", height: "100%" }}>
        <Box
          sx={{
            px: 2.5,
            py: 1,
            bgcolor: "#0B0E11",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #1C232B",
            flexShrink: 0,
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <AutoAwesomeOutlined sx={{ fontSize: 16, color: "#B4F82B" }} />
            <Typography sx={{ fontSize: "0.8rem", color: "#E2E8F0" }}>
              Need high-converting subject lines or HTML email copy?
            </Typography>
          </Stack>
          <Button
            size="small"
            onClick={() => openLoopioAi("email")}
            startIcon={<AutoAwesomeOutlined sx={{ fontSize: 14 }} />}
            sx={{
              textTransform: "none",
              fontWeight: 700,
              fontSize: "0.75rem",
              borderRadius: "8px",
              px: 1.5,
              py: 0.4,
              bgcolor: "#B4F82B",
              color: "#0B0E11",
              "&:hover": { bgcolor: "#A3E635" },
            }}
          >
            Generate with Loopio AI
          </Button>
        </Box>
        <Box sx={{ flex: 1, minHeight: 0 }}>
          <EmailEditor templateId={messageId} member={member ?? undefined} />
        </Box>
      </Stack>
    </TemplatePageContent>
  );
}

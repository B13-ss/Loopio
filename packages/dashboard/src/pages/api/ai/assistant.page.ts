import type { NextApiRequest, NextApiResponse } from "next";

import { apiAuth } from "../../../lib/requestContext";

export type AssistantMode = "email" | "optimize" | "journey" | "general";

interface AssistantRequestBody {
  prompt?: unknown;
  mode?: unknown;
  context?: unknown;
}

interface JourneyStepSuggestion {
  type: "trigger" | "action" | "delay" | "condition";
  title: string;
  description: string;
}

interface AssistantResponseBody {
  reply: string;
  provider: string;
  mode: AssistantMode;
  subjectLine?: string;
  emailBody?: string;
  journeySteps?: JourneyStepSuggestion[];
  configured: boolean;
}

const VALID_MODES = new Set<AssistantMode>([
  "email",
  "optimize",
  "journey",
  "general",
]);

function buildSystemInstruction(mode: AssistantMode): string {
  switch (mode) {
    case "email":
      return "You are Loopio AI, an expert lifecycle marketing copywriter. Respond with a compelling subject line on line 1 prefixed with 'Subject: ', followed by a blank line and concise, high-converting email body copy with personalization variables like {{ user.firstName }}. Keep tone sharp, warm, and brand-safe.";
    case "optimize":
      return "You are Loopio AI, a customer engagement strategist. Give 3 specific, actionable campaign optimization recommendations covering subject line A/B testing, send-time window, and audience segmentation. Be concise with bullet points.";
    case "journey":
      return "You are Loopio AI, a visual workflow architect. Design a concise multi-step customer journey using Trigger, Action, Delay, and Condition steps. Return a clear summary and concise numbered step list.";
    default:
      return "You are Loopio AI, an intelligent customer engagement assistant for Loopio. Give clear, concise, actionable guidance on lifecycle marketing, segmentation, templates, and automated journeys.";
  }
}

function buildFallbackResponse(
  prompt: string,
  mode: AssistantMode,
): AssistantResponseBody {
  const topic = prompt.trim().slice(0, 80) || "your campaign";
  if (mode === "email") {
    const subjectLine = `Quick idea to boost results from ${topic.replace(/\.+$/, "")}`;
    const emailBody = [
      "Hi {{ user.firstName | default: 'there' }},",
      "",
      `We noticed you've been exploring ${topic} — here's a tailored next step designed to help you get meaningful results faster.`,
      "",
      "• Instant setup in under 3 minutes",
      "• Smart automation tuned to your audience behavior",
      "• Live performance tracking inside Loopio",
      "",
      "Ready to activate your next growth loop?",
      "",
      "Warm regards,",
      "The Loopio Team",
    ].join("\n");
    return {
      provider: "loopio-preview",
      mode,
      configured: false,
      subjectLine,
      emailBody,
      reply: `Subject: ${subjectLine}\n\n${emailBody}`,
    };
  }
  if (mode === "journey") {
    const journeySteps: JourneyStepSuggestion[] = [
      {
        type: "trigger",
        title: "Event Trigger: Customer Added",
        description: `Enter users matching "${topic}"`,
      },
      {
        type: "action",
        title: "Send Welcome Email",
        description: "Personalized value intro with primary CTA",
      },
      {
        type: "delay",
        title: "Wait 3 Days",
        description: "Allow engagement window before follow-up",
      },
      {
        type: "condition",
        title: "Check Engagement Split",
        description: "Branch on email opened or product event",
      },
      {
        type: "action",
        title: "Send SMS / Follow-Up Offer",
        description: "Re-engage non-openers with concise reminder",
      },
    ];
    return {
      provider: "loopio-preview",
      mode,
      configured: false,
      journeySteps,
      reply: [
        `Suggested 5-step customer journey for "${topic}":`,
        "1. Trigger — Enter users when the target event fires.",
        "2. Action — Send personalized welcome email immediately.",
        "3. Delay — Wait 3 days in the recipient's local timezone.",
        "4. Condition — Split engaged vs. inactive users.",
        "5. Action — Send SMS reminder or exclusive incentive to inactive branch.",
      ].join("\n"),
    };
  }
  if (mode === "optimize") {
    return {
      provider: "loopio-preview",
      mode,
      configured: false,
      reply: [
        `Optimization plan for "${topic}":`,
        "• Subject A/B Test: Compare a curiosity-led subject with one that states a concrete benefit.",
        "• Local-Time Send Window: Schedule delivery at 9:00 AM in each recipient's local timezone.",
        "• Behavioral Segment: Exclude users active in the last 24h from win-back nudges to protect deliverability.",
      ].join("\n"),
    };
  }
  return {
    provider: "loopio-preview",
    mode,
    configured: false,
    reply: `I can help draft email copy, optimize "${topic}", or design an automated multi-step journey. Connect GEMINI_API_KEY, OPENAI_API_KEY, or ANTHROPIC_API_KEY in your server environment for live LLM responses.`,
  };
}

async function callGemini(
  apiKey: string,
  system: string,
  userPrompt: string,
): Promise<string> {
  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/interactions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        model: "gemini-helium",
        system_instruction: system,
        input: userPrompt,
      }),
    },
  );
  if (!response.ok) {
    throw new Error(`Gemini HTTP ${response.status}`);
  }
  const data = (await response.json()) as {
    outputs?: Array<{ text?: string }>;
    output_text?: string;
  };
  return (
    data.output_text ||
    data.outputs?.map((o) => o.text ?? "").join("\n").trim() ||
    ""
  );
}

async function callOpenAI(
  apiKey: string,
  system: string,
  userPrompt: string,
): Promise<string> {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        { role: "system", content: system },
        { role: "user", content: userPrompt },
      ],
      max_tokens: 700,
    }),
  });
  if (!response.ok) {
    throw new Error(`OpenAI HTTP ${response.status}`);
  }
  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return data.choices?.[0]?.message?.content?.trim() || "";
}

async function callAnthropic(
  apiKey: string,
  system: string,
  userPrompt: string,
): Promise<string> {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || "claude-3-5-sonnet-latest",
      max_tokens: 700,
      system,
      messages: [{ role: "user", content: userPrompt }],
    }),
  });
  if (!response.ok) {
    throw new Error(`Anthropic HTTP ${response.status}`);
  }
  const data = (await response.json()) as {
    content?: Array<{ text?: string }>;
  };
  return data.content?.map((c) => c.text ?? "").join("\n").trim() || "";
}

const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 12;
const RATE_WINDOW_MS = 60_000;
const MAX_RATE_BUCKETS = 10_000;

function getRateLimit(identity: string, now: number): boolean {
  let bucket = rateBuckets.get(identity);
  if (!bucket || bucket.resetAt <= now) {
    // Bound memory use if many distinct authenticated members hit this process.
    if (rateBuckets.size >= MAX_RATE_BUCKETS) {
      for (const [key, value] of rateBuckets) {
        if (value.resetAt <= now) rateBuckets.delete(key);
      }
    }
    if (rateBuckets.size >= MAX_RATE_BUCKETS) return false;
    rateBuckets.set(identity, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (bucket.count >= RATE_LIMIT) return false;
  bucket.count += 1;
  return true;
}

export const config = { api: { bodyParser: { sizeLimit: "16kb" } } };

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<AssistantResponseBody | { error: string }>,
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const auth = await apiAuth(req);
  if (auth.isErr()) {
    return res.status(auth.error.status).json({ error: auth.error.message });
  }

  const body = (req.body ?? {}) as AssistantRequestBody;
  const rawPrompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (!rawPrompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }
  if (rawPrompt.length > 2000) {
    return res.status(400).json({ error: "Prompt exceeds 2000 characters" });
  }

  const rawMode =
    typeof body.mode === "string" ? (body.mode as AssistantMode) : "general";
  const mode: AssistantMode = VALID_MODES.has(rawMode) ? rawMode : "general";
  const contextText =
    typeof body.context === "string" ? body.context.slice(0, 1000) : "";

  // Per-instance abuse guard. Multi-instance production deployments should
  // replace this process-local limiter with a shared store such as Redis.
  const identity = `${auth.value.workspace.id}:${auth.value.member.id}`;
  const now = Date.now();
  if (!getRateLimit(identity, now)) {
    res.setHeader("Retry-After", "60");
    return res.status(429).json({ error: "AI request limit reached. Please try again shortly." });
  }

  const userPrompt = contextText
    ? `${rawPrompt}\n\nContext:\n${contextText}`
    : rawPrompt;
  const systemInstruction = buildSystemInstruction(mode);

  const preferred = (process.env.LOOPIO_AI_PROVIDER || "").toLowerCase();
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  const anthropicKey = process.env.ANTHROPIC_API_KEY;

  const providerChain: Array<{ name: string; run: () => Promise<string> }> = [];
  if (geminiKey) {
    providerChain.push({
      name: "gemini",
      run: () => callGemini(geminiKey, systemInstruction, userPrompt),
    });
  }
  if (openaiKey) {
    providerChain.push({
      name: "openai",
      run: () => callOpenAI(openaiKey, systemInstruction, userPrompt),
    });
  }
  if (anthropicKey) {
    providerChain.push({
      name: "anthropic",
      run: () => callAnthropic(anthropicKey, systemInstruction, userPrompt),
    });
  }

  if (preferred) {
    providerChain.sort((a, b) =>
      a.name === preferred ? -1 : b.name === preferred ? 1 : 0,
    );
  }

  for (const candidate of providerChain) {
    try {
      const reply = await candidate.run();
      if (reply) {
        const subjectMatch =
          mode === "email" ? reply.match(/^Subject:\s*(.+)$/im) : null;
        return res.status(200).json({
          reply,
          provider: candidate.name,
          mode,
          configured: true,
          ...(subjectMatch
            ? {
                subjectLine: subjectMatch[1]?.trim(),
                emailBody: reply.replace(/^Subject:\s*.+\n*/i, "").trim(),
              }
            : {}),
        });
      }
    } catch {
      // Fall through to next configured provider or preview fallback
    }
  }

  return res.status(200).json(buildFallbackResponse(rawPrompt, mode));
}

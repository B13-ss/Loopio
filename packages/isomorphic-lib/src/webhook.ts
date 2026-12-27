import { ChannelType } from "./types";
export const DEFAULT_WEBHOOK_DEFINITION = { type: ChannelType.Webhook, identifierKey: "id", body: JSON.stringify({ config: { method: "POST", url: "https://example.com/webhook" }, data: { userId: "{{ user.id }}" } }, null, 2) };

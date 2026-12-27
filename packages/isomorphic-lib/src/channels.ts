import { ChannelType } from "./types";
export const CHANNEL_IDENTIFIERS: Record<ChannelType, string> = { [ChannelType.Email]: "email", [ChannelType.Sms]: "phone", [ChannelType.MobilePush]: "deviceToken", [ChannelType.Webhook]: "id" };

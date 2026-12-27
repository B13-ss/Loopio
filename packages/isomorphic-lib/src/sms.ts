import { ChannelType, SmsProviderType } from "./types";
export const isSmsProviderType = (v: unknown): v is SmsProviderType => typeof v === "string" && Object.values(SmsProviderType).includes(v as SmsProviderType);
export const defaultSmsDefinition = (body = "Hello!") => ({ type: ChannelType.Sms, body });

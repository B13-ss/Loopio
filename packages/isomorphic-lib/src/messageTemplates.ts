import { ChannelType } from "./types";
export function messageTemplatePath({ id, channel }: { id: string; channel: ChannelType }) { return channel === ChannelType.Sms ? "/templates/sms/" + id : channel === ChannelType.Webhook ? "/templates/webhook/" + id : channel === ChannelType.MobilePush ? "/templates/mobile-push/" + id : "/templates/email/" + id; }
export const messageTemplateDefinitionToDraft = <T,>(d: T): T => d;
export const messageTemplateDraftToDefinition = <T,>(d: T) => ({ isErr: () => false, isOk: () => true, value: d, unwrapOr: () => d });

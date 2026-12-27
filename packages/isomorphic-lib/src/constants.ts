import { ChannelType, EmailProviderType, InternalEventType, JourneyNodeType, SegmentNodeType, SmsProviderType } from "./types";
export const WORKSPACE_ID_HEADER = "df-workspace-id";
export const SEGMENT_ID_HEADER = "df-segment-id";
export const SUBSRIPTION_GROUP_ID_HEADER = "df-subscription-group-id";
export const MANUAL_SEGMENT_APPEND_HEADER = "df-manual-segment-append";
export const MESSAGE_ID_HEADER = "df-message-id";
export const OAUTH_COOKIE_NAME = "df-oauth-csrf";
export const UNAUTHORIZED_PAGE = "/waiting-room";
export const SINGLE_TENANT_LOGIN_PAGE = "/auth/single-tenant";
export const DEBUG_USER_ID1 = "1234";
export const WORKSPACE_TOMBSTONE_PREFIX = "tombstoned-";
export const CHANNEL_NAMES: Record<ChannelType, string> = { [ChannelType.Email]: "Email", [ChannelType.Sms]: "SMS", [ChannelType.MobilePush]: "Mobile Push", [ChannelType.Webhook]: "Webhook" };
export const DAY_INDICES = [0, 1, 2, 3, 4, 5, 6] as const;
export const DEFAULT_USER_PROPERTY_DELAY_OFFSET_DIRECTION = "After";
export const ENTRY_TYPES = new Set<JourneyNodeType>([JourneyNodeType.EntryNode, JourneyNodeType.EventEntryNode, JourneyNodeType.SegmentEntryNode]);
export const DEFAULT_SEGMENT_DEFINITION = { entryNode: { type: SegmentNodeType.And, id: "1", children: ["2"] }, nodes: [{ type: SegmentNodeType.Trait, id: "2", path: "", operator: { type: "Equals", value: "" } }] };
export enum SecretNames { SendGrid = "sendgrid", AmazonSes = "amazonses", PostMark = "postmark", Resend = "resend", Smtp = "smtp", MailChimp = "mailchimp", Twilio = "twilio", SignalWire = "signalwire", Webhook = "webhook", Subscription = "subscription", Fcm = "fcm", HubSpot = "hubspot", Gmail = "gmail" }
export const EMAIL_PROVIDER_TYPE_TO_SECRET_NAME: Record<string, SecretNames> = { [EmailProviderType.SendGrid]: SecretNames.SendGrid, [EmailProviderType.AmazonSes]: SecretNames.AmazonSes, [EmailProviderType.PostMark]: SecretNames.PostMark, [EmailProviderType.Resend]: SecretNames.Resend, [EmailProviderType.Smtp]: SecretNames.Smtp, [EmailProviderType.MailChimp]: SecretNames.MailChimp, [EmailProviderType.Gmail]: SecretNames.Gmail };
export const SMS_PROVIDER_TYPE_TO_SECRET_NAME: Record<string, SecretNames> = { [SmsProviderType.Twilio]: SecretNames.Twilio, [SmsProviderType.SignalWire]: SecretNames.SignalWire };
export const MESSAGE_EVENTS = new Set<string>([InternalEventType.MessageSent, InternalEventType.MessageSkipped, InternalEventType.MessageFailure, InternalEventType.EmailBounced, InternalEventType.EmailClicked, InternalEventType.EmailDelivered, InternalEventType.EmailDropped, InternalEventType.EmailMarkedSpam, InternalEventType.EmailOpened, InternalEventType.EmailProcessed, InternalEventType.SmsDelivered, InternalEventType.SmsFailed]);
export enum SourceType { Website = "website", Segment = "segment" }

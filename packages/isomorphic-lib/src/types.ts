import { Static, TSchema, Type } from "@sinclair/typebox";

export const Nullable = <T extends TSchema>(schema: T) =>
  Type.Union([schema, Type.Null()]);
export const NullableAndOptional = <T extends TSchema>(schema: T) =>
  Type.Optional(Type.Union([schema, Type.Null()]));
export const BoolStr = Type.Union([Type.Literal("true"), Type.Literal("false")]);
export type BoolStr = Static<typeof BoolStr>;
export type Present<T> = Exclude<T, null | undefined>;
export type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | { [key: string]: JSONValue };
export const JSONValue = Type.Any();

export enum CompletionStatus {
  NotStarted = "NotStarted",
  InProgress = "InProgress",
  Successful = "Successful",
  Failed = "Failed",
}
export type RequestStatus<T, E = Error> =
  | { type: CompletionStatus.NotStarted }
  | { type: CompletionStatus.InProgress }
  | { type: CompletionStatus.Successful; value: T }
  | { type: CompletionStatus.Failed; error: E };
export type EphemeralRequestStatus<E = Error> =
  | { type: CompletionStatus.NotStarted }
  | { type: CompletionStatus.InProgress }
  | { type: CompletionStatus.Successful }
  | { type: CompletionStatus.Failed; error: E };
export enum JsonResultType { Ok = "Ok", Err = "Err" }

export enum ChannelType { Email = "Email", Sms = "Sms", MobilePush = "MobilePush", Webhook = "Webhook" }
export enum EmailContentsType { Code = "Code", LowCode = "LowCode" }
export const EmailContentsTypeEnum = Type.Enum(EmailContentsType);
export enum EmailProviderType { SendGrid = "SendGrid", AmazonSes = "AmazonSes", PostMark = "PostMark", Resend = "Resend", Smtp = "Smtp", MailChimp = "MailChimp", Gmail = "Gmail", Test = "Test" }
export const EmailProviderTypeSchema = Type.Enum(EmailProviderType);
export const WorkspaceWideEmailProviderType = Type.Union([Type.Literal(EmailProviderType.Gmail)]);
export type WorkspaceWideEmailProviderType = Static<typeof WorkspaceWideEmailProviderType>;
export type WorkspaceWideEmailProviders = WorkspaceWideEmailProviderType;
export enum SmsProviderType { Twilio = "Twilio", SignalWire = "SignalWire", Test = "Test" }
export enum MobilePushProviderType { Fcm = "Fcm", Test = "Test" }
export enum SmtpSecretKey { Host = "host", Port = "port", Username = "username", Password = "password" }
export enum TwilioSenderOverrideType { PhoneNumber = "PhoneNumber", MessageSid = "MessageSid" }
export enum SignalWireSenderOverrideType { PhoneNumber = "PhoneNumber" }
export enum SubscriptionGroupType { OptIn = "OptIn", OptOut = "OptOut" }
export enum JourneyNodeType {
  EntryNode = "EntryNode",
  EventEntryNode = "EventEntryNode",
  SegmentEntryNode = "SegmentEntryNode",
  MessageNode = "MessageNode",
  DelayNode = "DelayNode",
  SegmentSplitNode = "SegmentSplitNode",
  WaitForNode = "WaitForNode",
  ExitNode = "ExitNode",
  RandomCohortNode = "RandomCohortNode",
  RateLimitNode = "RateLimitNode",
}
export enum AdditionalJourneyNodeType { EntryUiNode = "EntryUiNode" }
export enum JourneyUiNodeType {
  JourneyUiNodeDefinitionProps = "JourneyUiNodeDefinitionProps",
  JourneyUiNodeEmptyProps = "JourneyUiNodeEmptyProps",
  JourneyUiNodeLabelProps = "JourneyUiNodeLabelProps",
}
export enum JourneyUiEdgeType {
  JourneyUiDefinitionEdgeProps = "JourneyUiDefinitionEdgeProps",
  JourneyUiPlaceholderEdgeProps = "JourneyUiPlaceholderEdgeProps",
}
export enum DelayVariantType { Second = "Second", LocalTime = "LocalTime", UserProperty = "UserProperty" }
export enum SegmentSplitVariantType { Boolean = "Boolean" }
export enum SegmentNodeType {
  Trait = "Trait",
  And = "And",
  Or = "Or",
  SubscriptionGroup = "SubscriptionGroup",
  SubscriptionGroupUnsubscribed = "SubscriptionGroupUnsubscribed",
  Performed = "Performed",
  LastPerformed = "LastPerformed",
  KeyedPerformed = "KeyedPerformed",
  Email = "Email",
  Broadcast = "Broadcast",
  Manual = "Manual",
  RandomBucket = "RandomBucket",
  Everyone = "Everyone",
  Includes = "Includes",
}
export enum SegmentOperatorType {
  Equals = "Equals",
  NotEquals = "NotEquals",
  Exists = "Exists",
  NotExists = "NotExists",
  Within = "Within",
  HasBeen = "HasBeen",
  GreaterThanOrEqual = "GreaterThanOrEqual",
  LessThan = "LessThan",
  AbsoluteTimestamp = "AbsoluteTimestamp",
}
export enum RelationalOperators { Equals = "Equals", GreaterThanOrEqual = "GreaterThanOrEqual", LessThan = "LessThan" }
export enum SegmentHasBeenOperatorComparator { GTE = "GTE", LT = "LT" }
export enum UserPropertyDefinitionType {
  Id = "Id",
  AnonymousId = "AnonymousId",
  Trait = "Trait",
  Performed = "Performed",
  PerformedMany = "PerformedMany",
  KeyedPerformed = "KeyedPerformed",
  File = "File",
  Group = "Group",
  AnyOf = "AnyOf",
}
export enum UserPropertyOperatorType { Equals = "Equals" }
export enum SegmentStatusEnum { NotStarted = "NotStarted", Running = "Running", Paused = "Paused" }
export type SegmentStatus = `${SegmentStatusEnum}`;
export enum UserPropertyStatusEnum { Running = "Running", Paused = "Paused" }
export type UserPropertyStatus = `${UserPropertyStatusEnum}`;
export enum UserPropertyIndexType { String = "String", Number = "Number", Date = "Date" }
export enum JourneyResourceStatus { NotStarted = "NotStarted", Running = "Running", Paused = "Paused", Broadcast = "Broadcast" }
export enum BroadcastResourceVersionEnum { V1 = "V1", V2 = "V2" }
export const BroadcastStepKeys = {
  RECIPIENTS: "RECIPIENTS",
  CONTENT: "CONTENT",
  CONFIGURATION: "CONFIGURATION",
  DELIVERIES: "DELIVERIES",
  EVENTS: "EVENTS",
} as const;
export type BroadcastStepKey = (typeof BroadcastStepKeys)[keyof typeof BroadcastStepKeys];
export enum NodeStatsType {
  MessageNodeStats = "MessageNodeStats",
  SegmentSplitNodeStats = "SegmentSplitNodeStats",
  WaitForNodeStats = "WaitForNodeStats",
  DelayNodeStats = "DelayNodeStats",
}
export enum InternalEventType {
  MessageSent = "DFInternalMessageSent",
  MessageSkipped = "DFMessageSkipped",
  MessageFailure = "DFMessageFailure",
  BadWorkspaceConfiguration = "DFBadWorkspaceConfiguration",
  EmailBounced = "DFEmailBounced",
  EmailClicked = "DFEmailClicked",
  EmailDelivered = "DFEmailDelivered",
  EmailDropped = "DFEmailDropped",
  EmailMarkedSpam = "DFEmailMarkedSpam",
  EmailOpened = "DFEmailOpened",
  EmailProcessed = "DFEmailProcessed",
  SmsDelivered = "DFSmsDelivered",
  SmsFailed = "DFSmsFailed",
  SubscriptionChange = "DFSubscriptionChange",
  ManualSegmentUpdate = "DFManualSegmentUpdate",
  SegmentBroadcast = "DFSegmentBroadcast",
  JourneyEarlyExit = "DFJourneyEarlyExit",
  JourneyNodeProcessed = "DFJourneyNodeProcessed",
  UserGroupAssignment = "DFUserGroupAssignment",
  GroupUserAssignment = "DFGroupUserAssignment",
  AttachedFiles = "DFAttachedFiles",
}
export enum EventType { Identify = "identify", Track = "track", Page = "page", Screen = "screen", Group = "group", Alias = "alias" }
export enum DataSourceVariantType { SegmentIO = "SegmentIO" }
export enum IntegrationType { Sync = "Sync" }
export enum SourceControlProviderEnum { GitHub = "GitHub" }
export const SourceControlProvider = Type.Enum(SourceControlProviderEnum);
export enum WorkspaceStatusDbEnum { Active = "Active", Tombstoned = "Tombstoned", Paused = "Paused" }
export type WorkspaceStatusDb = `${WorkspaceStatusDbEnum}`;
export enum WorkspaceTypeAppEnum { Root = "Root", Parent = "Parent", Child = "Child" }
export type WorkspaceTypeApp = `${WorkspaceTypeAppEnum}`;
export enum RoleEnum { Admin = "Admin", WorkspaceManager = "WorkspaceManager", Author = "Author", Viewer = "Viewer" }
export type Role = `${RoleEnum}`;
export enum ResourceTypeEnum { Declarative = "Declarative", Internal = "Internal" }
export enum DuplicateResourceTypeEnum { Journey = "Journey", Segment = "Segment", MessageTemplate = "MessageTemplate", UserProperty = "UserProperty", Broadcast = "Broadcast" }
export enum CursorDirectionEnum { Before = "before", After = "after" }
export enum SortDirectionEnum { Asc = "asc", Desc = "desc" }
export type SortDirection = `${SortDirectionEnum}`;
export enum SortOrderEnum { Asc = "asc", Desc = "desc" }
export enum RenderMessageTemplateType { Mjml = "Mjml", PlainText = "PlainText", Emailo = "Emailo" }
export enum OauthFlowEnum { Redirect = "Redirect", PopUp = "PopUp" }
export enum TimeUnit { seconds = "seconds", minutes = "minutes", hours = "hours", days = "days", weeks = "weeks" }
export enum SearchDeliveriesRequestSortByEnum { sentAt = "sentAt", from = "from", to = "to", status = "status" }
export type SearchDeliveriesRequestSortBy = `${SearchDeliveriesRequestSortByEnum}`;
export enum AnalysisFilterKey { Journey = "journeyId", Broadcast = "broadcastId", Template = "templateId", Channel = "channel", MessageState = "messageState" }
export enum AnalysisGroupByKey { Journey = "journeyId", Broadcast = "broadcastId", Template = "templateId", Channel = "channel", MessageState = "messageState" }
export type DeliveriesAllowedColumn = "preview" | "from" | "to" | "status" | "origin" | "template" | "sentAt" | "updatedAt";
export enum LowCodeEmailDefaultType { Email = "Email" }
export enum SubscriptionChange { Subscribe = "Subscribe", Unsubscribe = "Unsubscribe" }
export type AllowedDayIndices = number[];

export enum FeatureNamesEnum { ComputePropertiesGlobal = "ComputePropertiesGlobal", WhiteLabel = "WhiteLabel" }
export const FeatureName = Type.Enum(FeatureNamesEnum);
export type FeatureName = Static<typeof FeatureName>;
export const FeatureConfigByType: Record<FeatureName, ReturnType<typeof Type.Any>> = {
  [FeatureNamesEnum.ComputePropertiesGlobal]: Type.Any(),
  [FeatureNamesEnum.WhiteLabel]: Type.Any(),
};
export type Features = Array<{ type: FeatureName } & Record<string, any>>;
export type WhiteLabelFeatureConfig = Record<string, unknown>;
export type FeatureMap = Record<string, boolean | string | number | WhiteLabelFeatureConfig | undefined>;

export const EmptyResponse = Type.Object({});
export type EmptyResponse = Static<typeof EmptyResponse>;
export const BaseMessageResponse = Type.Object({ message: Type.String() });
export type BaseMessageResponse = Static<typeof BaseMessageResponse>;
export const WorkspaceResource = Type.Object({ id: Type.String(), name: Type.String(), type: Type.Optional(Type.String()), parentWorkspaceId: Type.Optional(Type.String()) });
export type WorkspaceResource = Static<typeof WorkspaceResource>;
export const WorkspaceMemberResource = Type.Object({ id: Type.String(), email: Type.String(), emailVerified: Type.Boolean(), name: Type.Optional(Type.String()), nickname: Type.Optional(Type.String()), picture: Type.Optional(Type.String()), createdAt: Type.String() });
export type WorkspaceMemberResource = Static<typeof WorkspaceMemberResource>;
export const WorkspaceMemberRoleResource = Type.Object({ workspaceId: Type.String(), workspaceMemberId: Type.String(), workspaceName: Type.Optional(Type.String()), role: Type.String() });
export type WorkspaceMemberRoleResource = Static<typeof WorkspaceMemberRoleResource>;
export const WorkspaceMemberWithRoles = Type.Object({ member: WorkspaceMemberResource, roles: Type.Array(WorkspaceMemberRoleResource) });
export type WorkspaceMemberWithRoles = Static<typeof WorkspaceMemberWithRoles>;
export const DFRequestContext = Type.Object({ workspace: WorkspaceResource, member: WorkspaceMemberResource, memberRoles: Type.Array(WorkspaceMemberRoleResource) });
export type DFRequestContext = Static<typeof DFRequestContext>;

export const SegmentDefinition = Type.Any();
export type SegmentDefinition = { entryNode: SegmentNode; nodes: SegmentNode[] };
export type SegmentNode = Record<string, any>;
export type BodySegmentNode = Record<string, any>;
export type TraitSegmentNode = Record<string, any>;
export type PerformedSegmentNode = Record<string, any>;
export type LastPerformedSegmentNode = Record<string, any>;
export type KeyedPerformedSegmentNode = Record<string, any>;
export type EmailSegmentNode = Record<string, any>;
export type ManualSegmentNode = Record<string, any>;
export type RandomBucketSegmentNode = Record<string, any>;
export type IncludesSegmentNode = Record<string, any>;
export type SubscriptionGroupSegmentNode = Record<string, any>;
export type SegmentEqualsOperator = Record<string, any>;
export type SegmentNotEqualsOperator = Record<string, any>;
export type SegmentGreaterThanOrEqualOperator = Record<string, any>;
export type SegmentLessThanOperator = Record<string, any>;
export type SegmentHasBeenOperator = Record<string, any>;
export type SegmentWithinOperator = Record<string, any>;
export type SegmentAbsoluteTimestampOperator = Record<string, any>;
export type SegmentOperator = Record<string, any>;
export type KeyedPerformedPropertiesOperator = Record<string, any>;
export const SegmentResource = Type.Any();
export type SegmentResource = Record<string, any>;
export const PartialSegmentResource = Type.Any();
export type PartialSegmentResource = Record<string, any>;
export const SavedSegmentResource = Type.Any();
export type SavedSegmentResource = Record<string, any>;
export const UpsertSegmentResource = Type.Any();
export type UpsertSegmentResource = Record<string, any>;
export const UpsertSegmentValidationError = Type.Any();
export type UpsertSegmentValidationError = Record<string, any>;
export const UpdateSegmentStatusRequest = Type.Any();
export type UpdateSegmentStatusRequest = Record<string, any>;
export const DeleteSegmentRequest = Type.Any();
export type DeleteSegmentRequest = Record<string, any>;
export const GetSegmentsRequest = Type.Any();
export type GetSegmentsRequest = Record<string, any>;
export const GetSegmentsResponse = Type.Any();
export type GetSegmentsResponse = { segments: SavedSegmentResource[] };

export const JourneyDefinition = Type.Any();
export type JourneyDefinition = { entryNode: EntryNode; exitNode: ExitNode; nodes: JourneyBodyNode[] };
export const JourneyDraft = Type.Any();
export type JourneyDraft = { nodes: JourneyUiDraftNode[]; edges: JourneyUiDraftEdge[] };
export type JourneyNode = Record<string, any>;
export type JourneyBodyNode = Record<string, any>;
export type EntryNode = Record<string, any>;
export type EventEntryNode = Record<string, any>;
export type SegmentEntryNode = Record<string, any>;
export type ExitNode = Record<string, any>;
export type MessageNode = Record<string, any>;
export type DelayNode = Record<string, any>;
export type SegmentSplitNode = Record<string, any>;
export type WaitForNode = Record<string, any>;
export type WaitForSegmentChild = Record<string, any>;
export type RandomCohortNode = Record<string, any>;
export type RandomCohortChild = Record<string, any>;
export type RandomCohortUiChild = Record<string, any>;
export type EntryUiNodeProps = Record<string, any>;
export type EntryUiNodeVariant = Record<string, any>;
export type ExitUiNodeProps = Record<string, any>;
export type DelayUiNodeProps = Record<string, any>;
export type DelayUiNodeVariant = Record<string, any>;
export type MessageUiNodeProps = Record<string, any>;
export type BaseMessageUiNodeProps = Record<string, any>;
export type SegmentSplitUiNodeProps = Record<string, any>;
export type WaitForUiNodeProps = Record<string, any>;
export type RandomCohortUiNodeProps = Record<string, any>;
export type JourneyNodeUiProps = Record<string, any>;
export type JourneyUiBodyNodeTypeProps = Record<string, any>;
export type JourneyUiDefinitionEdgeProps = Record<string, any>;
export type JourneyUiDraftEdge = Record<string, any>;
export type JourneyUiDraftNode = Record<string, any>;
export type JourneyUiEdgeProps = Record<string, any>;
export type JourneyUiNodeDefinitionProps = Record<string, any>;
export type JourneyUiNodeEmptyProps = Record<string, any>;
export type JourneyUiNodeLabelProps = Record<string, any>;
export type JourneyUiNodePairing = Record<string, any>;
export type JourneyUiNodePresentationalProps = Record<string, any>;
export type JourneyUiNodeTypeProps = Record<string, any>;
export type JourneyUiPlaceholderEdgeProps = Record<string, any>;
export const JourneyResource = Type.Any();
export type JourneyResource = Record<string, any>;
export const SavedJourneyResource = Type.Any();
export type SavedJourneyResource = Record<string, any>;
export const MinimalJourneysResource = Type.Any();
export type MinimalJourneysResource = Record<string, any>;
export const UpsertJourneyResource = Type.Any();
export type UpsertJourneyResource = Record<string, any>;
export const DeleteJourneyRequest = Type.Any();
export type DeleteJourneyRequest = Record<string, any>;
export const GetJourneysRequest = Type.Any();
export type GetJourneysRequest = Record<string, any>;
export const GetJourneysResponseItem = Type.Any();
export type GetJourneysResponseItem = Record<string, any>;
export const GetJourneysResponse = Type.Any();
export type GetJourneysResponse = { journeys: GetJourneysResponseItem[] };
export const JourneyStats = Type.Any();
export type JourneyStats = Record<string, any>;
export const JourneyStatsRequest = Type.Any();
export type JourneyStatsRequest = Record<string, any>;
export const JourneyStatsResponse = Type.Any();
export type JourneyStatsResponse = Record<string, any>;
export const GetJourneyEditorStatsRequest = Type.Any();
export type GetJourneyEditorStatsRequest = Record<string, any>;
export const GetJourneyEditorStatsResponse = Type.Any();
export type GetJourneyEditorStatsResponse = Record<string, any>;

export const BroadcastResource = Type.Any();
export type BroadcastResource = Record<string, any>;
export const BroadcastResourceV2 = Type.Any();
export type BroadcastResourceV2 = Record<string, any>;
export const BroadcastResourceAllVersions = Type.Any();
export type BroadcastResourceAllVersions = Record<string, any>;
export const BroadcastConfiguration = Type.Any();
export type BroadcastConfiguration = Record<string, any>;
export const BroadcastV2Config = Type.Any();
export type BroadcastV2Config = Record<string, any>;
export const BroadcastSmsMessageVariant = Type.Any();
export type BroadcastSmsMessageVariant = Record<string, any>;
export const BroadcastErrorHandling = Type.Any();
export type BroadcastErrorHandling = Record<string, any>;
export const GetBroadcastsV2Request = Type.Any();
export type GetBroadcastsV2Request = Record<string, any>;
export const GetBroadcastsResponse = Type.Any();
export type GetBroadcastsResponse = BroadcastResourceAllVersions[];
export const UpsertBroadcastV2Request = Type.Any();
export type UpsertBroadcastV2Request = Record<string, any>;
export const UpdateBroadcastRequest = Type.Any();
export type UpdateBroadcastRequest = Record<string, any>;
export const UpdateBroadcastArchiveRequest = Type.Any();
export type UpdateBroadcastArchiveRequest = Record<string, any>;
export const TriggerBroadcastRequest = Type.Any();
export type TriggerBroadcastRequest = Record<string, any>;
export const StartBroadcastRequest = Type.Any();
export type StartBroadcastRequest = Record<string, any>;
export const PauseBroadcastRequest = Type.Any();
export type PauseBroadcastRequest = Record<string, any>;
export const ResumeBroadcastRequest = Type.Any();
export type ResumeBroadcastRequest = Record<string, any>;
export const CancelBroadcastRequest = Type.Any();
export type CancelBroadcastRequest = Record<string, any>;
export const RecomputeBroadcastSegmentRequest = Type.Any();
export type RecomputeBroadcastSegmentRequest = Record<string, any>;

export const MessageTemplateResource = Type.Any();
export type MessageTemplateResource = Record<string, any>;
export const MessageTemplateResourceDefinition = Type.Any();
export type MessageTemplateResourceDefinition = Record<string, any>;
export const MessageTemplateResourceDraft = Type.Any();
export type MessageTemplateResourceDraft = Record<string, any>;
export const CodeEmailTemplateResource = Type.Any();
export type CodeEmailTemplateResource = Record<string, any>;
export const LowCodeEmailTemplateResource = Type.Any();
export type LowCodeEmailTemplateResource = Record<string, any>;
export const MessageTemplateConfiguration = Type.Any();
export type MessageTemplateConfiguration = Record<string, any>;
export const UpsertMessageTemplateResource = Type.Any();
export type UpsertMessageTemplateResource = Record<string, any>;
export const ResetMessageTemplateResource = Type.Any();
export type ResetMessageTemplateResource = Record<string, any>;
export const DeleteMessageTemplateRequest = Type.Any();
export type DeleteMessageTemplateRequest = Record<string, any>;
export const GetMessageTemplatesRequest = Type.Any();
export type GetMessageTemplatesRequest = Record<string, any>;
export const GetMessageTemplatesResponse = Type.Any();
export type GetMessageTemplatesResponse = { templates: MessageTemplateResource[] };
export const MessageTemplateTestRequest = Type.Any();
export type MessageTemplateTestRequest = Record<string, any>;
export const EmailMessageTemplateTestRequest = Type.Any();
export type EmailMessageTemplateTestRequest = Record<string, any>;
export const SmsMessageTemplateTestRequest = Type.Any();
export type SmsMessageTemplateTestRequest = Record<string, any>;
export const MobilePushMessageTemplateTestRequest = Type.Any();
export type MobilePushMessageTemplateTestRequest = Record<string, any>;
export const WebhookMessageTemplateTestRequest = Type.Any();
export type WebhookMessageTemplateTestRequest = Record<string, any>;
export const MessageTemplateTestResponse = Type.Any();
export type MessageTemplateTestResponse = Record<string, any>;
export const RenderMessageTemplateRequest = Type.Any();
export type RenderMessageTemplateRequest = Record<string, any>;
export const RenderMessageTemplateRequestContent = Type.Any();
export type RenderMessageTemplateRequestContent = Record<string, any>;
export const RenderMessageTemplateRequestContents = Type.Any();
export type RenderMessageTemplateRequestContents = Record<string, any>;
export const RenderMessageTemplateResponse = Type.Any();
export type RenderMessageTemplateResponse = Record<string, any>;

export const UserPropertyDefinition = Type.Any();
export type UserPropertyDefinition = Record<string, any>;
export type AnyOfUserPropertyDefinition = Record<string, any>;
export type FileUserPropertyDefinition = Record<string, any>;
export type GroupChildrenUserPropertyDefinitions = Record<string, any>;
export type GroupUserPropertyDefinition = Record<string, any>;
export type KeyedPerformedUserPropertyDefinition = Record<string, any>;
export type PerformedUserPropertyDefinition = Record<string, any>;
export type TraitUserPropertyDefinition = Record<string, any>;
export type LeafUserPropertyDefinition = Record<string, any>;
export const UserPropertyResource = Type.Any();
export type UserPropertyResource = Record<string, any>;
export const SavedUserPropertyResource = Type.Any();
export type SavedUserPropertyResource = Record<string, any>;
export const UpsertUserPropertyResource = Type.Any();
export type UpsertUserPropertyResource = Record<string, any>;
export const UpsertUserPropertyError = Type.Any();
export type UpsertUserPropertyError = Record<string, any>;
export const UpdateUserPropertyStatusRequest = Type.Any();
export type UpdateUserPropertyStatusRequest = Record<string, any>;
export const DeleteUserPropertyRequest = Type.Any();
export type DeleteUserPropertyRequest = Record<string, any>;
export const ReadAllUserPropertiesRequest = Type.Any();
export type ReadAllUserPropertiesRequest = Record<string, any>;
export const ReadAllUserPropertiesResponse = Type.Any();
export type ReadAllUserPropertiesResponse = { userProperties: SavedUserPropertyResource[] };
export const UserPropertyAssignments = Type.Record(Type.String(), Type.Any());
export type UserPropertyAssignments = Record<string, any>;
export const UserPropertyIndexResource = Type.Any();
export type UserPropertyIndexResource = Record<string, any>;
export const GetUserPropertyIndicesResponse = Type.Any();
export type GetUserPropertyIndicesResponse = { indices: UserPropertyIndexResource[] };
export const GetUsersRequest = Type.Object({ workspaceId: Type.Optional(Type.String()), cursor: Type.Optional(Type.String()), direction: Type.Optional(Type.Enum(CursorDirectionEnum)), limit: Type.Optional(Type.Number()) });
export type GetUsersRequest = Static<typeof GetUsersRequest> & Record<string, any>;
export const GetUsersResponseItem = Type.Any();
export type GetUsersResponseItem = Record<string, any>;
export const GetUsersResponse = Type.Any();
export type GetUsersResponse = { users: GetUsersResponseItem[]; userCount: number; nextCursor?: string; previousCursor?: string };
export const GetUsersUserPropertyFilter = Type.Any();
export type GetUsersUserPropertyFilter = Record<string, any>;
export const DeleteUsersRequest = Type.Any();
export type DeleteUsersRequest = Record<string, any>;

export const SubscriptionGroupResource = Type.Any();
export type SubscriptionGroupResource = Record<string, any>;
export const SavedSubscriptionGroupResource = Type.Any();
export type SavedSubscriptionGroupResource = Record<string, any>;
export const UpsertSubscriptionGroupResource = Type.Any();
export type UpsertSubscriptionGroupResource = Record<string, any>;
export const UpsertSubscriptionGroupResourceOther = Type.Any();
export type UpsertSubscriptionGroupResourceOther = Record<string, any>;
export const DeleteSubscriptionGroupRequest = Type.Any();
export type DeleteSubscriptionGroupRequest = Record<string, any>;
export const UpsertSubscriptionGroupAssignmentsRequest = Type.Any();
export type UpsertSubscriptionGroupAssignmentsRequest = Record<string, any>;
export const UserSubscriptionResource = Type.Any();
export type UserSubscriptionResource = Record<string, any>;
export const UserSubscriptionsUpdate = Type.Any();
export type UserSubscriptionsUpdate = Record<string, any>;
export const SubscriptionParams = Type.Object({ w: Type.String(), h: Type.String(), i: Type.String(), ik: Type.String(), s: Type.Optional(Type.String()), sub: Type.Optional(Type.String()), isPreview: Type.Optional(Type.String()), showAllChannels: Type.Optional(Type.String()) });
export type SubscriptionParams = Static<typeof SubscriptionParams>;

export const DefaultEmailProviderResource = Type.Any();
export type DefaultEmailProviderResource = Record<string, any>;
export const PersistedEmailProvider = Type.Any();
export type PersistedEmailProvider = Record<string, any>;
export const DefaultSmsProviderResource = Type.Any();
export type DefaultSmsProviderResource = Record<string, any>;
export const PersistedSmsProvider = Type.Any();
export type PersistedSmsProvider = Record<string, any>;
export const DataSourceConfigurationResource = Type.Any();
export type DataSourceConfigurationResource = Record<string, any>;
export const IntegrationDefinition = Type.Any();
export type IntegrationDefinition = Record<string, any>;
export const IntegrationResource = Type.Any();
export type IntegrationResource = Record<string, any>;
export const UpsertIntegrationResource = Type.Any();
export type UpsertIntegrationResource = Record<string, any>;
export const SyncIntegration = Type.Any();
export type SyncIntegration = Record<string, any>;
export const SecretResource = Type.Any();
export type SecretResource = Record<string, any>;
export const SecretAvailabilityResource = Type.Any();
export type SecretAvailabilityResource = Record<string, any>;
export const UpsertSecretRequest = Type.Any();
export type UpsertSecretRequest = Record<string, any>;
export const WriteKeyResource = Type.Any();
export type WriteKeyResource = Record<string, any>;
export const AdminApiKeyResource = Type.Any();
export type AdminApiKeyResource = Record<string, any>;
export const CreateAdminApiKeyRequest = Type.Any();
export type CreateAdminApiKeyRequest = Record<string, any>;
export const CreateAdminApiKeyResponse = Type.Any();
export type CreateAdminApiKeyResponse = Record<string, any>;
export const DeleteAdminApiKeyRequest = Type.Any();
export type DeleteAdminApiKeyRequest = Record<string, any>;
export const CreateWorkspaceMemberRoleRequest = Type.Any();
export type CreateWorkspaceMemberRoleRequest = Record<string, any>;
export const UpdateWorkspaceMemberRoleRequest = Type.Any();
export type UpdateWorkspaceMemberRoleRequest = Record<string, any>;
export const DeleteWorkspaceMemberRoleRequest = Type.Any();
export type DeleteWorkspaceMemberRoleRequest = Record<string, any>;
export const GetWorkspaceMemberRolesRequest = Type.Any();
export type GetWorkspaceMemberRolesRequest = Record<string, any>;
export const GetWorkspaceMemberRolesResponse = Type.Any();
export type GetWorkspaceMemberRolesResponse = Record<string, any>;
export const SetCsrfCookieRequest = Type.Any();
export type SetCsrfCookieRequest = Record<string, any>;
export const GetGmailAuthorizationRequest = Type.Any();
export type GetGmailAuthorizationRequest = Record<string, any>;
export const GetGmailAuthorizationResponse = Type.Any();
export type GetGmailAuthorizationResponse = Record<string, any>;

export const GetEventsRequest = Type.Any();
export type GetEventsRequest = Record<string, any>;
export const GetEventsResponseItem = Type.Any();
export type GetEventsResponseItem = Record<string, any>;
export const GetEventsResponse = Type.Any();
export type GetEventsResponse = { events: GetEventsResponseItem[] };
export const DownloadEventsRequest = Type.Any();
export type DownloadEventsRequest = Record<string, any>;
export const GetTraitsRequest = Type.Any();
export type GetTraitsRequest = Record<string, any>;
export const GetTraitsResponse = Type.Any();
export type GetTraitsResponse = { traits: string[] };
export const GetPropertiesRequest = Type.Any();
export type GetPropertiesRequest = Record<string, any>;
export const GetPropertiesResponse = Type.Any();
export type GetPropertiesResponse = { properties: Record<string, string[]> };
export const SearchDeliveriesRequest = Type.Any();
export type SearchDeliveriesRequest = Record<string, any>;
export const SearchDeliveriesResponseItem = Type.Any();
export type SearchDeliveriesResponseItem = Record<string, any>;
export const SearchDeliveriesResponse = Type.Any();
export type SearchDeliveriesResponse = { items: SearchDeliveriesResponseItem[]; cursor?: string };
export const DownloadDeliveriesRequest = Type.Any();
export type DownloadDeliveriesRequest = Record<string, any>;
export const GetChartDataRequest = Type.Any();
export type GetChartDataRequest = Record<string, any>;
export const GetChartDataResponse = Type.Any();
export type GetChartDataResponse = { data: ChartDataPoint[] };
export const ChartDataPoint = Type.Any();
export type ChartDataPoint = Record<string, any>;
export const AnalysisChartConfiguration = Type.Any();
export type AnalysisChartConfiguration = Record<string, any>;
export const AnalysisChartFilters = Type.Any();
export type AnalysisChartFilters = Record<string, any>;
export const GetSummarizedDataRequest = Type.Any();
export type GetSummarizedDataRequest = Record<string, any>;
export const GetSummarizedDataResponse = Type.Any();
export type GetSummarizedDataResponse = { metrics: SummaryMetric[] };
export const SummaryMetric = Type.Any();
export type SummaryMetric = Record<string, any>;
export const GetComputedPropertyPeriodsRequest = Type.Any();
export type GetComputedPropertyPeriodsRequest = Record<string, any>;
export const GetComputedPropertyPeriodsResponse = Type.Any();
export type GetComputedPropertyPeriodsResponse = { periods: ComputedPropertyPeriod[] };
export const ComputedPropertyPeriod = Type.Any();
export type ComputedPropertyPeriod = Record<string, any>;
export const TriggerRecomputeRequest = Type.Any();
export type TriggerRecomputeRequest = Record<string, any>;
export const GetResourcesRequest = Type.Any();
export type GetResourcesRequest = Record<string, any>;
export const GetResourcesResponse = Type.Any();
export type GetResourcesResponse = Record<string, any>;
export const DuplicateResourceRequest = Type.Any();
export type DuplicateResourceRequest = Record<string, any>;
export const DuplicateResourceResponse = Type.Any();
export type DuplicateResourceResponse = Record<string, any>;
export const RelatedResourceProperties = Type.Any();
export type RelatedResourceProperties = Record<string, any>;
export const CsvUploadValidationError = Type.Any();
export type CsvUploadValidationError = Record<string, any>;

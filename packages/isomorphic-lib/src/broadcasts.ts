export const getBroadcastSegmentId = (id: string) => "broadcast-segment-" + id;
export const getBroadcastMessageTemplateId = (id: string) => "broadcast-template-" + id;
export const getBroadcastSegmentName = (p: { name: string }) => "Broadcast - " + p.name;
export const getBroadcastJourneyName = (p: { name: string }) => "Broadcast - " + p.name;
export const getBroadcastTemplateName = (p: { name: string }) => "Broadcast - " + p.name;
export const getBroadcastMessageTemplateName = (p: { name: string }) => "Broadcast - " + p.name;
export const isInternalBroadcastTemplate = (t: { name?: string; resourceType?: string }) => Boolean(t.resourceType === "Internal" || t.name?.startsWith("Broadcast - "));

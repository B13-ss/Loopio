export type HeritageMap = Map<string, { children: Set<string>; descendants: Set<string>; ancestors: Set<string> }>;
export const getNodeId = (n: { id?: string; type: string }) => n.id ?? n.type;
export const buildHeritageMap = (_d: unknown): HeritageMap => new Map();
export const findDirectChildren = () => [];
export const getNearestFromChildren = () => [];
export const getJourneyConstraintViolations = () => [];
export const getSubscribedSegments = () => new Set<string>();

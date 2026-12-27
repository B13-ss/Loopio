import { v4 as uuid } from "uuid";
import { SegmentNodeType } from "./types";
export const getNewManualSegmentVersion = () => Date.now();
export const isBodySegmentNode = (n: { type?: string }) => n.type !== SegmentNodeType.And && n.type !== SegmentNodeType.Or;
export const generateSegmentNodeId = () => uuid();

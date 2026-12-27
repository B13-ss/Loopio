export function writeKeyToHeader(p: { secretKey?: string; writeKeyName?: string; writeKeyValue?: string }) { return "Basic " + (p.writeKeyValue ?? p.secretKey ?? ""); }

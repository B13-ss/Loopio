export function isStringPresent(v: unknown): v is string { return typeof v === "string" && v.trim().length > 0; }
export function isNaturalNumber(v: string) { return /^\d+$/.test(v); }
export function isFloat(v: string) { return /^-?\d+(\.\d+)?$/.test(v); }
export function getStringBeforeAsterisk(v: string) { const i = v.indexOf("*"); return i === -1 ? v : v.slice(0, i); }

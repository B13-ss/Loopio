export function toBase64(v: string) { return typeof Buffer !== "undefined" ? Buffer.from(v, "utf8").toString("base64") : btoa(v); }

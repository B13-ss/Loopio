export function toJsonPathParam(p: { path: string }) { const s = p.path.trim(); return !s ? "$" : s.startsWith("$") ? s : "$." + s; }

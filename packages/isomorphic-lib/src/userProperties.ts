export const fileUserPropertyToPerformed = (d: Record<string, any>) => d;
export const parseUserProperty = (_d: unknown, v: string) => { try { const p = JSON.parse(v); return { isOk: () => true, isErr: () => false, value: p, unwrapOr: () => p }; } catch { return { isOk: () => true, isErr: () => false, value: v, unwrapOr: () => v }; } };

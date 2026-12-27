export function idxUnsafe<T>(a: readonly T[], i: number): T { const v = a[i]; if (v === undefined) throw new Error("Index out of bounds"); return v; }
export function arrayDefault<T>(a: readonly T[], d: T): T { return a.length > 0 ? (a[0] as T) : d; }

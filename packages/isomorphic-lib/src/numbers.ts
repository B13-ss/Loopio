export function round(v: number, p = 0) { const m = 10 ** p; return Math.round(v * m) / m; }
export function parseInt(v: string, r = 10) { const n = Number.parseInt(v, r); if (Number.isNaN(n)) throw new Error("Invalid int: " + v); return n; }
export function parseFloat(v: string) { const n = Number.parseFloat(v); if (Number.isNaN(n)) throw new Error("Invalid float: " + v); return n; }
export function floorToNearest(v: number, n: number) { return Math.floor(v / n) * n; }

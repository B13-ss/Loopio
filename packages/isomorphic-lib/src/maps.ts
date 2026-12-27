export function getUnsafe<K, V>(m: Map<K, V>, k: K): V { const v = m.get(k); if (v === undefined) throw new Error("Key not found: " + String(k)); return v; }

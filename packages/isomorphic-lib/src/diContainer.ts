export class DiContainer { private r = new Map<string, unknown>(); register<T>(k: string, v: T) { this.r.set(k, v); } resolve<T>(k: string): T { return this.r.get(k) as T; } }

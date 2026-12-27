import { Result } from "neverthrow";
export function unwrap<T, E>(r: Result<T, E>): T { if (r.isErr()) { throw r.error instanceof Error ? r.error : new Error(String(r.error)); } return r.value; }

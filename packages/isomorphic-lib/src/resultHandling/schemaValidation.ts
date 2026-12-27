import { Static, TSchema } from "@sinclair/typebox";
import { Value } from "@sinclair/typebox/value";
import { err, ok, Result } from "neverthrow";
export function schemaValidate<T extends TSchema>(v: unknown, s: T): Result<Static<T>, unknown[]> { return Value.Check(s, v) ? ok(v as Static<T>) : err([...Value.Errors(s, v)]); }
export function schemaValidateWithErr<T extends TSchema>(v: unknown, s: T): Result<Static<T>, Error> { if (Value.Check(s, v)) return ok(v as Static<T>); return err(new Error([...Value.Errors(s, v)].map((e) => e.path + ": " + e.message).join(", ") || "Validation failed")); }
export function jsonParseSafe<T = unknown>(str: string): Result<T, SyntaxError> { try { return ok(JSON.parse(str) as T); } catch (e) { return err(e instanceof SyntaxError ? e : new SyntaxError(String(e))); } }
export function jsonParseSafeWithSchema<T extends TSchema>(str: string, s: T): Result<Static<T>, Error> { const p = jsonParseSafe(str); return p.isErr() ? err(p.error) : schemaValidateWithErr(p.value, s); }

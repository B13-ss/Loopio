import { randomUUID } from "crypto";
import { and, eq } from "drizzle-orm";
import { createDecoder, createVerifier } from "fast-jwt";
import { schemaValidate } from "isomorphic-lib/src/resultHandling/schemaValidation";
import { err, ok, Result } from "neverthrow";
import { validate } from "uuid";

import { generateSecureKey } from "./crypto";
import { db } from "./db";
import {
  secret as dbSecret,
  workspace as dbWorkspace,
  writeKey as dbWriteKey,
} from "./db/schema";
import logger from "./logger";
import {
  OpenIdProfile,
  Workspace,
  WorkspaceStatusDbEnum,
  WriteKeyResource,
} from "./types";

const decoder = createDecoder();

/**
 * @deprecated Does not verify JWT signatures. Use verifyJwtHeader for authentication.
 */
export function decodeJwtHeader(header: string): OpenIdProfile | null {
  const bearerToken = header.replace(/^Bearer\s+/i, "");
  const decoded: unknown | null = bearerToken ? decoder(bearerToken) : null;

  if (!decoded) {
    return null;
  }
  const result = schemaValidate(decoded, OpenIdProfile);
  if (result.isErr()) {
    return null;
  }
  return result.value;
}

/**
 * Cryptographically verifies a Bearer JWT token for multi-tenant authentication.
 * Fails closed (returns null) if no verification key is configured or verification fails.
 */
export function verifyJwtHeader(header: string): OpenIdProfile | null {
  if (!header || !/^Bearer\s+/i.test(header)) {
    return null;
  }
  const bearerToken = header.replace(/^Bearer\s+/i, "").trim();
  if (!bearerToken) {
    return null;
  }

  const verificationKey =
    process.env.JWT_PUBLIC_KEY ||
    process.env.JWT_SECRET ||
    process.env.SECRET_KEY;
  if (!verificationKey) {
    logger().error(
      "Multi-tenant JWT verification failed: no JWT_PUBLIC_KEY, JWT_SECRET, or SECRET_KEY configured",
    );
    return null;
  }

  try {
    const verify = createVerifier({
      key: verificationKey,
      ...(process.env.JWT_ISSUER ? { allowedIss: process.env.JWT_ISSUER } : {}),
      ...(process.env.JWT_AUDIENCE
        ? { allowedAud: process.env.JWT_AUDIENCE }
        : {}),
    });
    const verified: unknown = verify(bearerToken);
    const result = schemaValidate(verified, OpenIdProfile);
    if (result.isErr()) {
      return null;
    }
    if (!result.value.sub || !result.value.email) {
      return null;
    }
    return result.value;
  } catch (e) {
    logger().warn({ err: e }, "Rejected invalid or unverified multi-tenant JWT");
    return null;
  }
}

export function canWorkspaceReceiveEvents({
  workspace,
}: {
  workspace: Workspace;
}): boolean {
  return (
    workspace.status === WorkspaceStatusDbEnum.Active &&
    workspace.type !== "Parent"
  );
}

export async function canWorkspaceReceiveEventsById({
  workspaceId,
}: {
  workspaceId: string;
}): Promise<boolean> {
  const workspace = await db().query.workspace.findFirst({
    where: eq(dbWorkspace.id, workspaceId),
  });
  if (!workspace) {
    return false;
  }
  return canWorkspaceReceiveEvents({ workspace });
}

export type ValidateWriteKeyError =
  | "InvalidWriteKey"
  | "WorkspaceInactive"
  | "WorkspaceIneligible";

/**
 *
 * @param writeKey Authorization header of the form "basic <encodedWriteKey>".
 * The write key is encoded in base64, taking the form base64(secretKeyId:secretKeyValue).
 * @returns if the writeKey is valid, returns the workspace id, otherwise returns null
 */
export async function validateWriteKey({
  writeKey,
}: {
  writeKey: string;
}): Promise<Result<string, ValidateWriteKeyError>> {
  // Extract the encodedWriteKey from the header
  const encodedWriteKey = writeKey.split(" ")[1];
  if (!encodedWriteKey) {
    return err("InvalidWriteKey");
  }

  // Decode the writeKey
  const decodedWriteKey = Buffer.from(encodedWriteKey, "base64").toString(
    "utf-8",
  );

  // Split the writeKey into secretKeyId and secretKeyValue
  const [secretKeyId, secretKeyValue] = decodedWriteKey.split(":");

  if (!secretKeyId || !validate(secretKeyId)) {
    return err("InvalidWriteKey");
  }

  const writeKeySecret = await db().query.secret.findFirst({
    where: eq(dbSecret.id, secretKeyId),
    with: {
      workspace: true,
    },
  });

  if (!writeKeySecret) {
    return err("InvalidWriteKey");
  }
  if (!canWorkspaceReceiveEvents({ workspace: writeKeySecret.workspace })) {
    return err("WorkspaceIneligible");
  }

  // Compare the secretKeyValue with the value from the database
  return writeKeySecret.value === secretKeyValue
    ? ok(writeKeySecret.workspaceId)
    : err("InvalidWriteKey");
}

export async function getOrCreateWriteKey({
  writeKeyName,
  workspaceId,
}: {
  workspaceId: string;
  writeKeyName: string;
}): Promise<WriteKeyResource> {
  const writeKeyValue = generateSecureKey(8);
  logger().debug(
    {
      writeKeyName,
      workspaceId,
      writeKeyValue,
    },
    "creating write key",
  );
  return db().transaction(async (tx) => {
    const existingSecret = await tx.query.secret.findFirst({
      where: and(
        eq(dbSecret.workspaceId, workspaceId),
        eq(dbSecret.name, writeKeyName),
      ),
      with: {
        writeKeys: true,
      },
    });
    const existingWriteKey = existingSecret?.writeKeys[0];

    if (existingWriteKey && existingSecret.value) {
      return {
        workspaceId: existingSecret.workspaceId,
        writeKeyName: existingSecret.name,
        writeKeyValue: existingSecret.value,
        secretId: existingSecret.id,
      } satisfies WriteKeyResource;
    }

    // Try to find the secret, create if it doesn't exist
    const [secret] = await tx
      .insert(dbSecret)
      .values({
        workspaceId,
        name: writeKeyName,
        value: writeKeyValue,
      })
      .onConflictDoNothing()
      .returning();
    if (!secret) {
      throw new Error("Failed to create secret");
    }

    // Try to find the writeKey, create if it doesn't exist
    await tx
      .insert(dbWriteKey)
      .values({
        id: randomUUID(),
        secretId: secret.id,
        workspaceId,
      })
      .onConflictDoNothing();
    return {
      workspaceId,
      writeKeyName,
      writeKeyValue,
      secretId: secret.id,
    } satisfies WriteKeyResource;
  });
}

export async function getWriteKeys({
  workspaceId,
}: {
  workspaceId: string;
}): Promise<WriteKeyResource[]> {
  const writeKeys = await db().query.writeKey.findMany({
    where: eq(dbWriteKey.workspaceId, workspaceId),
    with: {
      secret: {
        columns: {
          name: true,
          value: true,
          id: true,
        },
      },
    },
  });
  return writeKeys.flatMap((writeKey) => {
    if (!writeKey.secret.value) {
      return [];
    }
    return {
      writeKeyName: writeKey.secret.name,
      writeKeyValue: writeKey.secret.value,
      secretId: writeKey.secret.id,
      workspaceId,
    };
  });
}

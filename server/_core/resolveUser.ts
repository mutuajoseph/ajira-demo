import type { Request } from "express";
import { getAuth } from "@clerk/express";
import type { User } from "../../drizzle/schema";
import * as db from "../db";
import { clerkClient } from "./clerk";
import { ENV } from "./env";

export async function resolveUserFromRequest(req: Request): Promise<User | null> {
  const { userId } = getAuth(req);
  if (ENV.authDebug) {
    const route = req.originalUrl ?? req.url ?? "";
    console.log("[Auth] resolveUser", {
      route: route.slice(0, 120),
      hasClerkUserId: Boolean(userId),
      userId: userId ?? null,
    });
  }

  if (!userId) {
    return null;
  }

  let user = await db.getUserByClerkId(userId);
  const signedInAt = new Date();

  if (user) {
    await db.upsertUser({
      clerkId: userId,
      lastSignedIn: signedInAt,
    });
    user = await db.getUserByClerkId(userId);
    if (ENV.authDebug) {
      console.log("[Auth] existing DB user", { dbUserId: user?.id, clerkId: userId });
    }
    return user ?? null;
  }

  if (ENV.authDebug) {
    console.log("[Auth] first-time Clerk user, fetching profile + upserting DB", { clerkId: userId });
  }

  const cu = await clerkClient.users.getUser(userId);
  const primaryEmail =
    cu.emailAddresses.find(e => e.id === cu.primaryEmailAddressId)?.emailAddress ??
    null;
  const name =
    [cu.firstName, cu.lastName].filter(Boolean).join(" ") ||
    cu.username ||
    null;
  const ext = cu.externalAccounts?.[0];
  const loginMethod = ext?.provider
    ? String(ext.provider).toLowerCase()
    : "oauth";

  await db.upsertUser({
    clerkId: userId,
    name,
    email: primaryEmail,
    loginMethod,
    lastSignedIn: signedInAt,
  });

  const created = await db.getUserByClerkId(userId);
  if (ENV.authDebug) {
    console.log("[Auth] upsert complete", { dbUserId: created?.id, email: created?.email ?? null });
  }
  return created ?? null;
}

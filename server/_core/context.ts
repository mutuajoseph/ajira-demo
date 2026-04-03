import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";
import type { User } from "../../drizzle/schema";
import { resolveUserFromRequest } from "./resolveUser";

export type TrpcContext = {
  req: CreateExpressContextOptions["req"];
  res: CreateExpressContextOptions["res"];
  user: User | null;
};

export async function createContext(
  opts: CreateExpressContextOptions
): Promise<TrpcContext> {
  let user: User | null = null;

  try {
    user = await resolveUserFromRequest(opts.req);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (message.includes("Unknown column 'clerkId'") || message.includes("clerkId")) {
      console.error(
        "[Auth] DB schema is missing users.clerkId. Apply migrations: run `pnpm exec drizzle-kit migrate` (uses DATABASE_URL), or run SQL in drizzle/0003_clerk_id.sql on your database."
      );
    }
    console.error("[Auth] resolveUserFromRequest failed", err);
    user = null;
  }

  return {
    req: opts.req,
    res: opts.res,
    user,
  };
}

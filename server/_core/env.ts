function parseAdminIds(raw: string | undefined): string[] {
  if (!raw?.trim()) return [];
  return raw
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);
}

export const ENV = {
  clerkSecretKey: process.env.CLERK_SECRET_KEY ?? "",
  /**
   * Clerk Express expects `CLERK_PUBLISHABLE_KEY`. We also accept `VITE_*` (Vite client)
   * and `NEXT_PUBLIC_*` (common copy-paste from Next.js docs).
   */
  clerkPublishableKey:
    process.env.CLERK_PUBLISHABLE_KEY ??
    process.env.VITE_CLERK_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ??
    "",
  databaseUrl: process.env.DATABASE_URL ?? "",
  clerkAdminUserIds: parseAdminIds(process.env.CLERK_ADMIN_USER_IDS),
  isProduction: process.env.NODE_ENV === "production",
  forgeApiUrl: process.env.BUILT_IN_FORGE_API_URL ?? "",
  forgeApiKey: process.env.BUILT_IN_FORGE_API_KEY ?? "",
  /** Set `CLERK_AUTH_DEBUG=1` for `[Auth]` server logs (stdout). */
  authDebug: process.env.CLERK_AUTH_DEBUG === "1",
};

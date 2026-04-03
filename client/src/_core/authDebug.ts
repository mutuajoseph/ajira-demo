/**
 * Set `VITE_AUTH_DEBUG=true` in `.env.local` and restart Vite to log `[Auth]` lines in the browser console.
 */
export function isAuthDebug(): boolean {
  return import.meta.env.VITE_AUTH_DEBUG === "true";
}

export function authLog(...args: unknown[]): void {
  if (!isAuthDebug()) return;
  console.log("[Auth]", ...args);
}

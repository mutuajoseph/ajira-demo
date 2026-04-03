import { authLog } from "@/_core/authDebug";
import { SIGN_IN_PATH } from "@/const";
import { trpc } from "@/lib/trpc";
import { useAuth as useClerkAuth, useClerk } from "@clerk/clerk-react";
import { useCallback, useEffect, useMemo } from "react";

type UseAuthOptions = {
  redirectOnUnauthenticated?: boolean;
  redirectPath?: string;
};

export function useAuth(options?: UseAuthOptions) {
  const { redirectOnUnauthenticated = false, redirectPath = SIGN_IN_PATH } =
    options ?? {};
  const { isLoaded: clerkLoaded, isSignedIn } = useClerkAuth();
  const { signOut } = useClerk();
  const utils = trpc.useUtils();

  const meQuery = trpc.auth.me.useQuery(undefined, {
    retry: false,
    refetchOnWindowFocus: false,
    enabled: clerkLoaded && Boolean(isSignedIn),
  });

  const logout = useCallback(async () => {
    try {
      await signOut();
    } finally {
      utils.auth.me.setData(undefined, null);
      await utils.auth.me.invalidate();
    }
  }, [signOut, utils]);

  const loading = !clerkLoaded || (Boolean(isSignedIn) && meQuery.isLoading);

  const state = useMemo(() => {
    return {
      user: meQuery.data ?? null,
      loading,
      error: meQuery.error ?? null,
      isAuthenticated: Boolean(isSignedIn && meQuery.data),
    };
  }, [loading, meQuery.data, meQuery.error, isSignedIn]);

  useEffect(() => {
    authLog("useAuth snapshot", {
      clerkLoaded,
      isSignedIn,
      meQueryStatus: meQuery.status,
      meFetchStatus: meQuery.fetchStatus,
      hasDbUser: Boolean(meQuery.data),
      dbUserId: meQuery.data?.id ?? null,
      isAuthenticated: Boolean(isSignedIn && meQuery.data),
      error: meQuery.error?.message ?? null,
    });
  }, [
    clerkLoaded,
    isSignedIn,
    meQuery.status,
    meQuery.fetchStatus,
    meQuery.data,
    meQuery.error,
  ]);

  useEffect(() => {
    if (!redirectOnUnauthenticated) return;
    if (loading) return;
    if (state.user) return;
    if (typeof window === "undefined") return;
    if (window.location.pathname === redirectPath) return;
    if (isSignedIn && meQuery.isLoading) return;

    if (!isSignedIn) {
      window.location.href = redirectPath;
    }
  }, [
    redirectOnUnauthenticated,
    redirectPath,
    loading,
    state.user,
    isSignedIn,
    meQuery.isLoading,
  ]);

  return {
    ...state,
    refresh: () => meQuery.refetch(),
    logout,
  };
}

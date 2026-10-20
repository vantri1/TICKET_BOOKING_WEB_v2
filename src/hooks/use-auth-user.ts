"use client";

import { useSyncExternalStore, useMemo, useCallback } from "react";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  address?: string;
}

function subscribe(callback: () => void) {
  window.addEventListener("auth-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("auth-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  return localStorage.getItem("ticketluxe_user");
}

function getServerSnapshot() {
  return null;
}

export function useAuthUser() {
  // useSyncExternalStore là chuẩn chính thống của React 18/19 cho external store
  const rawUser = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const user = useMemo(() => {
    if (!rawUser) return null;
    try {
      return JSON.parse(rawUser) as AuthUser;
    } catch {
      return null;
    }
  }, [rawUser]);

  const logout = useCallback(() => {
    localStorage.removeItem("ticketluxe_user");
    window.dispatchEvent(new Event("auth-change"));
  }, []);

  return { user, isLoading: false, logout };
}

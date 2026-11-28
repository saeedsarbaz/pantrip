"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import type { AppState } from "@/data/types";
import { actions, getServerSnapshot, getSnapshot, subscribe, type Actions } from "./store";

type StoreValue = { state: AppState } & Actions;

const StoreContext = createContext<StoreValue | null>(null);

/**
 * Provides the global state. The state is read from localStorage, which only exists in the
 * browser, so nothing is rendered until it is loaded. This avoids a flash of seed data.
 */
export function StoreProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (!state) return null;
  return <StoreContext.Provider value={{ state, ...actions }}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside <StoreProvider>");
  return value;
}

import { createContext, useContext, type ReactNode } from "react";
import { useLanyard } from "./useLanyard";
import type { LanyardState } from "../types";

const PresenceContext = createContext<LanyardState | null>(null);

/** One Lanyard socket for the whole page, shared by hero + Discord card. */
export function PresenceProvider({ children }: { children: ReactNode }) {
  const state = useLanyard();
  return <PresenceContext.Provider value={state}>{children}</PresenceContext.Provider>;
}

export function usePresence(): LanyardState {
  const ctx = useContext(PresenceContext);
  if (!ctx) throw new Error("usePresence must be used inside <PresenceProvider>");
  return ctx;
}

export const STATUS_LABEL: Record<string, string> = {
  online: "Online",
  idle: "Idle",
  dnd: "Do Not Disturb",
  offline: "Offline",
};

export const STATUS_COLOR: Record<string, string> = {
  online: "#4ade80",
  idle: "#f2c879",
  dnd: "#e04a5f",
  offline: "#6b7a90",
};

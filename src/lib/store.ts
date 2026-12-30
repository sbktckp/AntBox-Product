"use client";
import { useSyncExternalStore } from "react";
import type { Correction, LogEntry, Outcome } from "./types";

export type State = {
  startedAt: number | null;
  firstResultAt: number | null;
  /** Bills above this amount need a second confirmation. */
  limit: number;
  corrections: Record<string, Correction>;
  outcomes: Record<string, Outcome>;
  log: LogEntry[];
};

const KEY = "invoice-review-v1";
const initial: State = { startedAt: null, firstResultAt: null, limit: 5000, corrections: {}, outcomes: {}, log: [] };

let state: State | null = null;
const listeners = new Set<() => void>();

function read(): State {
  if (!state) {
    try {
      state = { ...initial, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
    } catch {
      state = initial; // Storage is blocked or corrupt: the demo still works for this visit.
    }
  }
  return state as State;
}

export function update(change: (s: State) => Partial<State>) {
  state = { ...read(), ...change(read()) };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
  listeners.forEach((l) => l());
}

export const reset = () => update(() => initial);

/** null while the page is loading, before saved progress can be read. */
export function useStore(): State | null {
  return useSyncExternalStore<State | null>(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    read,
    () => null,
  );
}

export function record(entry: Omit<LogEntry, "at">, more: (s: State) => Partial<State> = () => ({})) {
  update((s) => ({ ...more(s), log: [...s.log, { ...entry, at: Date.now() }] }));
}

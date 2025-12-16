// src/store/budgetStore.ts
"use client";

import { create } from "zustand";
import localforage from "localforage";

export type SyncStatus = "local-only" | "sync-pending" | "synced";

export type Budget = {
  income: number;
  monthlyBills: number;
  food: number;
  transport: number;
  subscriptions: number;
  miscellaneous: number;
};

type BudgetState = {
  budget: Budget;
  status: SyncStatus;
  lastSyncedAt: string | null;
  isHydrated: boolean;
  setField: (field: keyof Budget, value: number) => void;
  setStatus: (status: SyncStatus) => void;
  setLastSyncedAt: (iso: string | null) => void;
  hydrateFromStorage: () => Promise<void>;
};

const STORAGE_KEY = "budgetbox_budget_v1";

const defaultBudget: Budget = {
  income: 0,
  monthlyBills: 0,
  food: 0,
  transport: 0,
  subscriptions: 0,
  miscellaneous: 0,
};

async function saveToIndexedDB(state: { budget: Budget; status: SyncStatus }) {
  try {
    await localforage.setItem(STORAGE_KEY, state);
  } catch (err) {
    // fail silently; app must still work
    console.error("Failed to save budget to IndexedDB", err);
  }
}

export const useBudgetStore = create<BudgetState>((set, get) => ({
  budget: defaultBudget,
  status: "local-only",
  lastSyncedAt: null,
  isHydrated: false,

  setField: (field, value) => {
    const nextBudget = {
      ...get().budget,
      [field]: isNaN(value) ? 0 : value,
    };

    const nextStatus: SyncStatus =
      get().status === "synced" ? "sync-pending" : get().status;

    set({ budget: nextBudget, status: nextStatus });

    // auto-save to IndexedDB on every change
    void saveToIndexedDB({ budget: nextBudget, status: nextStatus });
  },

  setStatus: (status) => set({ status }),

  setLastSyncedAt: (iso) => set({ lastSyncedAt: iso }),

  hydrateFromStorage: async () => {
    try {
      const stored = await localforage.getItem<{
        budget: Budget;
        status: SyncStatus;
      }>(STORAGE_KEY);

      if (stored && stored.budget) {
        set({
          budget: stored.budget,
          status: stored.status ?? "local-only",
          isHydrated: true,
        });
      } else {
        set({ isHydrated: true });
      }
    } catch (err) {
      console.error("Failed to hydrate budget from IndexedDB", err);
      set({ isHydrated: true });
    }
  },
}));

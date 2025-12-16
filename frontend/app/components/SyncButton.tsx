// src/components/SyncButton.tsx
"use client";

import { useState } from "react";
import { useBudgetStore } from "../store/budgetStore";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

export function SyncButton() {
  const budget = useBudgetStore((s) => s.budget);
  const status = useBudgetStore((s) => s.status);
  const setStatus = useBudgetStore((s) => s.setStatus);
  const setLastSyncedAt = useBudgetStore((s) => s.setLastSyncedAt);

  const [loading, setLoading] = useState(false);

  const handleSync = async () => {
    if (loading) return;
    setLoading(true);
    setStatus("sync-pending");

    try {
      const res = await fetch(`${API_BASE}/budget/sync`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ budget }),
      });

      if (!res.ok) {
        throw new Error(`Sync failed with status ${res.status}`);
      }

      const data = await res.json();
      if (data.success) {
        setStatus("synced");
        setLastSyncedAt(data.syncedAt || new Date().toISOString());
      } else {
        setStatus("sync-pending");
      }
    } catch (err) {
      console.error("Sync error", err);
      setStatus("sync-pending");
    } finally {
      setLoading(false);
    }
  };

  const disabled = loading;

  return (
    <button
      type="button"
      onClick={handleSync}
      disabled={disabled}
      className="inline-flex items-center gap-2 rounded-md border border-sky-600 bg-sky-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-sky-500 disabled:cursor-not-allowed disabled:border-slate-700 disabled:bg-slate-800 disabled:text-slate-400"
    >
      {loading ? "Syncing..." : "Sync Now"}
    </button>
  );
}

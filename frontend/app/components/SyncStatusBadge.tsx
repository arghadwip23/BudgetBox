"use client";

import { useBudgetStore } from "../store/budgetStore";

export function SyncStatusBadge() {
  const status = useBudgetStore((s) => s.status);
  const lastSyncedAt = useBudgetStore((s) => s.lastSyncedAt);

  let label = "Local Only";
  let classes =
    "bg-slate-800 text-slate-200 border border-slate-600";

  if (status === "sync-pending") {
    label = "Sync Pending";
    classes =
      "bg-amber-500/10 text-amber-200 border border-amber-500/40";
  } else if (status === "synced") {
    label = "Synced";
    classes =
      "bg-emerald-500/10 text-emerald-200 border border-emerald-500/40";
  }

  return (
    <div className="flex flex-col items-end gap-1 text-xs">
      <span className={`inline-flex items-center rounded-full px-3 py-1 ${classes}`}>
        {label}
      </span>
      {lastSyncedAt && (
        <span className="text-[11px] text-slate-500">
          Last synced: {new Date(lastSyncedAt).toLocaleString()}
        </span>
      )}
    </div>
  );
}

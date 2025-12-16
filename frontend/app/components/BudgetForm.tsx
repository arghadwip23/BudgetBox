"use client";

import { useEffect } from "react";
import { useBudgetStore, Budget } from "../store/budgetStore";

// Explicit union of keys from Budget type
type BudgetKey = keyof Budget;

const fields: { key: BudgetKey; label: string; helper?: string }[] = [
  { key: "income", label: "Income", helper: "Monthly income" },
  { key: "monthlyBills", label: "Monthly Bills", helper: "Rent, EMI, utilities" },
  { key: "food", label: "Food", helper: "Groceries and dining" },
  { key: "transport", label: "Transport", helper: "Fuel, cab, commute" },
  { key: "subscriptions", label: "Subscriptions", helper: "OTT, SaaS, apps" },
  { key: "miscellaneous", label: "Miscellaneous Others" },
];

export function BudgetForm() {
  const budget = useBudgetStore((s) => s.budget);
  const isHydrated = useBudgetStore((s) => s.isHydrated);
  const setField = useBudgetStore((s) => s.setField);
  const hydrateFromStorage = useBudgetStore((s) => s.hydrateFromStorage);

  useEffect(() => {
    if (!isHydrated) {
      void hydrateFromStorage();
    }
  }, [isHydrated, hydrateFromStorage]);

  if (!isHydrated) {
    return (
      <div className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-400">
        Loading your local budget...
      </div>
    );
  }

  return (
    <section className="space-y-4 rounded-lg border border-slate-800 bg-slate-900 p-4">
      <header className="flex items-baseline justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-100">
            Monthly Budget
          </h2>
          <p className="text-sm text-slate-400">
            All changes are auto-saved locally in your browser (IndexedDB).
          </p>
        </div>
      </header>

      <div className="space-y-3">
        {fields.map((field) => (
          <div key={field.key} className="space-y-1">
            <label className="flex justify-between text-sm font-medium text-slate-200">
              <span>{field.label}</span>
            </label>
            <input
              type="number"
              inputMode="decimal"
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              value={budget[field.key] ?? 0}
              onChange={(e) =>
                setField(field.key, parseFloat(e.target.value || "0"))
              }
              min={0}
            />
            {field.helper && (
              <p className="text-xs text-slate-500">{field.helper}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

"use client";

import { useMemo } from "react";
import { useBudgetStore } from "../store/budgetStore";

type Suggestion = {
  type: "warning" | "info";
  message: string;
};

export function SuggestionsList() {
  const budget = useBudgetStore((s) => s.budget);

  const suggestions = useMemo<Suggestion[]>(() => {
    const totalExpenses =
      budget.monthlyBills +
      budget.food +
      budget.transport +
      budget.subscriptions +
      budget.miscellaneous;

    const result: Suggestion[] = [];

    if (budget.income > 0) {
      const foodPct = (budget.food / budget.income) * 100;
      const subsPct = (budget.subscriptions / budget.income) * 100;

      if (foodPct > 40) {
        result.push({
          type: "warning",
          message:
            "Food expenses are above 40% of your income. Consider reducing food spend next month.",
        });
      }

      if (subsPct > 30) {
        result.push({
          type: "warning",
          message:
            "Subscriptions are above 30% of your income. Consider cancelling unused apps or plans.",
        });
      }
    }

    const savings = budget.income - totalExpenses;
    if (savings < 0) {
      result.push({
        type: "warning",
        message:
          "Your expenses exceed your income. Try cutting costs or increasing income to avoid negative savings.",
      });
    }

    if (result.length === 0) {
      result.push({
        type: "info",
        message:
          "No anomalies detected. Your budget looks balanced based on the current rules.",
      });
    }

    return result;
  }, [budget]);

  return (
    <section className="space-y-3 rounded-lg border border-slate-800 bg-slate-900 p-4">
      <header>
        <h2 className="text-lg font-semibold text-slate-100">
          Suggestions and Warnings
        </h2>
        <p className="text-sm text-slate-400">
          Simple rule-based checks on your spending pattern.
        </p>
      </header>

      <div className="space-y-2">
        {suggestions.map((s, idx) => (
          <div
            key={idx}
            className={
              "rounded-md border px-3 py-2 text-sm " +
              (s.type === "warning"
                ? "border-amber-500/40 bg-amber-500/5 text-amber-200"
                : "border-emerald-500/30 bg-emerald-500/5 text-emerald-200")
            }
          >
            {s.message}
          </div>
        ))}
      </div>
    </section>
  );
}

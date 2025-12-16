"use client";

import { useMemo } from "react";
import { useBudgetStore } from "../store/budgetStore";
import { CategoryPieChart } from "../components/CategoryPiechart";

export function Dashboard() {
  const budget = useBudgetStore((s) => s.budget);

  const { totalExpenses, burnRate, savingsPotential, monthEndPrediction } =
    useMemo(() => {
      const totalExpenses =
        budget.monthlyBills +
        budget.food +
        budget.transport +
        budget.subscriptions +
        budget.miscellaneous;

      const burnRate =
        budget.income > 0 ? totalExpenses / budget.income : 0;

      const savingsPotential = budget.income - totalExpenses;
      const monthEndPrediction = savingsPotential;

      return { totalExpenses, burnRate, savingsPotential, monthEndPrediction };
    }, [budget]);

  return (
    <section className="space-y-4 rounded-lg border border-slate-800 bg-slate-900 p-4">
      <header>
        <h2 className="text-lg font-semibold text-slate-100">
          Dashboard
        </h2>
        <p className="text-sm text-slate-400">
          Auto-generated analytics based on your current budget.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        <StatCard label="Income" value={budget.income} />
        <StatCard label="Total Expenses" value={totalExpenses} />
        <StatCard label="Burn Rate" value={burnRate} format="percent" />
        <StatCard
          label="Savings Potential"
          value={savingsPotential}
        />
        <StatCard
          label="Month-End Prediction"
          value={monthEndPrediction}
        />
      </div>

      <CategoryPieChart />
    </section>
  );
}

type StatCardProps = {
  label: string;
  value: number;
  format?: "currency" | "percent";
};

function StatCard({ label, value, format }: StatCardProps) {
  const display =
    format === "percent"
      ? `${(value * 100).toFixed(1)} %`
      : value.toFixed(2);

  return (
    <div className="rounded-md border border-slate-800 bg-slate-950 px-3 py-2">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 text-lg font-semibold text-slate-100">
        {display}
      </p>
    </div>
  );
}

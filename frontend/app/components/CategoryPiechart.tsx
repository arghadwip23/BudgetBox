// src/components/CategoryPieChart.tsx
"use client";

import { useMemo } from "react";
import { useBudgetStore } from "../store/budgetStore";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = ["#0ea5e9", "#22c55e", "#f97316", "#a855f7", "#e11d48"];

const RADIAN = Math.PI / 180;
const renderPercentageLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.6;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  if (percent === 0) return null;

  return (
    <text
      x={x}
      y={y}
      fill="#f9fafb"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      fontSize={10}
    >
      {(percent * 100).toFixed(0)}%
    </text>
  );
};

export function CategoryPieChart() {
  const budget = useBudgetStore((s) => s.budget);

  const data = useMemo(
    () => [
      { name: "Monthly Bills", value: budget.monthlyBills },
      { name: "Food", value: budget.food },
      { name: "Transport", value: budget.transport },
      { name: "Subscriptions", value: budget.subscriptions },
      { name: "Miscellaneous", value: budget.miscellaneous },
    ],
    [budget]
  );

  const total = data.reduce((sum, item) => sum + item.value, 0);
  if (total === 0) {
    return (
      <div className="rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-400">
        Add some expenses to see the category pie chart.
      </div>
    );
  }

  return (
    <div className="h-64 rounded-md border border-slate-800 bg-slate-950 px-3 py-2">
      <p className="mb-2 text-xs font-medium text-slate-300">
        Expense Breakdown by Category
      </p>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={80}
            paddingAngle={2}
            labelLine={false}
            label={renderPercentageLabel}
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#020617",
              borderColor: "#1e293b",
              fontSize: 12,
            }}
            formatter={(value: any, name: any) => [
              value,
              name as string,
            ]}
          />
          <Legend
            wrapperStyle={{ fontSize: 11 }}
            iconSize={8}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

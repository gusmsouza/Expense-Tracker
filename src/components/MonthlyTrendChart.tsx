import type { Expense } from "@/types/expense";
import { formatCurrency } from "@/lib/format";
import { monthlyTotals } from "@/lib/stats";

export function MonthlyTrendChart({ expenses }: { expenses: Expense[] }) {
  const months = monthlyTotals(expenses, 6);
  const max = Math.max(...months.map((month) => month.total), 1);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-slate-900">Monthly Spending Trend</h3>
      <div className="flex h-48 items-end justify-between gap-3">
        {months.map((month) => {
          const heightPercent = Math.max((month.total / max) * 100, month.total > 0 ? 4 : 0);
          return (
            <div key={month.key} className="group flex flex-1 flex-col items-center gap-2">
              <div className="relative flex h-36 w-full items-end justify-center">
                <div
                  className="w-full max-w-10 rounded-t-md bg-indigo-500 transition-all group-hover:bg-indigo-600"
                  style={{ height: `${heightPercent}%` }}
                  title={formatCurrency(month.total)}
                />
              </div>
              <span className="text-xs font-medium text-slate-500">{month.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

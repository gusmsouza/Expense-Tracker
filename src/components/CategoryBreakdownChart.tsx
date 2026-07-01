import type { Expense } from "@/types/expense";
import { CATEGORY_META } from "@/lib/categories";
import { formatCurrency } from "@/lib/format";
import { categoryTotals } from "@/lib/stats";
import { EmptyState } from "@/components/EmptyState";

const SIZE = 160;
const STROKE = 22;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function CategoryBreakdownChart({ expenses }: { expenses: Expense[] }) {
  const totals = categoryTotals(expenses);

  if (totals.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-sm font-semibold text-slate-900">Spending by Category</h3>
        <EmptyState title="No data yet" description="Add expenses to see your category breakdown." />
      </div>
    );
  }

  let cumulativePercent = 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-slate-900">Spending by Category</h3>
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="-rotate-90 shrink-0">
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="#f1f5f9"
            strokeWidth={STROKE}
          />
          {totals.map((entry) => {
            const dash = (entry.percentage / 100) * CIRCUMFERENCE;
            const offset = (cumulativePercent / 100) * CIRCUMFERENCE;
            cumulativePercent += entry.percentage;
            return (
              <circle
                key={entry.category}
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS}
                fill="none"
                stroke={CATEGORY_META[entry.category].hex}
                strokeWidth={STROKE}
                strokeDasharray={`${dash} ${CIRCUMFERENCE - dash}`}
                strokeDashoffset={-offset}
                strokeLinecap="butt"
              />
            );
          })}
        </svg>

        <ul className="w-full space-y-2">
          {totals.map((entry) => (
            <li key={entry.category} className="flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2 text-slate-600">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: CATEGORY_META[entry.category].hex }}
                  aria-hidden
                />
                {entry.category}
              </span>
              <span className="flex items-center gap-2">
                <span className="font-medium text-slate-900">{formatCurrency(entry.total)}</span>
                <span className="w-10 text-right text-xs text-slate-400">
                  {entry.percentage.toFixed(0)}%
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

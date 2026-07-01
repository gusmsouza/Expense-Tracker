import type { Expense } from "@/types/expense";
import { CATEGORY_META } from "@/lib/categories";
import { formatCurrency } from "@/lib/format";
import { averageExpense, spendingInMonth, topCategory, totalSpending } from "@/lib/stats";

interface SummaryCardsProps {
  expenses: Expense[];
}

interface CardConfig {
  label: string;
  value: string;
  hint: string;
  icon: string;
  accent: string;
}

export function SummaryCards({ expenses }: SummaryCardsProps) {
  const now = new Date();
  const total = totalSpending(expenses);
  const monthTotal = spendingInMonth(expenses, now);
  const top = topCategory(expenses);
  const average = averageExpense(expenses);

  const cards: CardConfig[] = [
    {
      label: "Total Spending",
      value: formatCurrency(total),
      hint: `${expenses.length} transaction${expenses.length === 1 ? "" : "s"}`,
      icon: "💰",
      accent: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "This Month",
      value: formatCurrency(monthTotal),
      hint: new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(now),
      icon: "📅",
      accent: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Top Category",
      value: top ? top.category : "—",
      hint: top ? `${formatCurrency(top.total)} (${top.percentage.toFixed(0)}%)` : "No data yet",
      icon: top ? CATEGORY_META[top.category].icon : "🏷️",
      accent: "bg-orange-50 text-orange-600",
    },
    {
      label: "Average Expense",
      value: formatCurrency(average),
      hint: "Per transaction",
      icon: "📈",
      accent: "bg-purple-50 text-purple-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">{card.label}</span>
            <span className={`flex h-8 w-8 items-center justify-center rounded-lg text-base ${card.accent}`}>
              {card.icon}
            </span>
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">{card.value}</p>
          <p className="mt-1 text-xs text-slate-400">{card.hint}</p>
        </div>
      ))}
    </div>
  );
}

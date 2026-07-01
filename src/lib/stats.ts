import type { Category, Expense } from "@/types/expense";
import { CATEGORIES } from "@/types/expense";
import { isSameMonth } from "@/lib/format";

export function totalSpending(expenses: Expense[]): number {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0);
}

export function spendingInMonth(expenses: Expense[], reference: Date): number {
  return expenses
    .filter((expense) => isSameMonth(expense.date, reference))
    .reduce((sum, expense) => sum + expense.amount, 0);
}

export function averageExpense(expenses: Expense[]): number {
  if (expenses.length === 0) return 0;
  return totalSpending(expenses) / expenses.length;
}

export interface CategoryTotal {
  category: Category;
  total: number;
  percentage: number;
}

export function categoryTotals(expenses: Expense[]): CategoryTotal[] {
  const total = totalSpending(expenses);
  const sums = new Map<Category, number>(CATEGORIES.map((cat) => [cat, 0]));

  for (const expense of expenses) {
    sums.set(expense.category, (sums.get(expense.category) ?? 0) + expense.amount);
  }

  return CATEGORIES.map((category) => ({
    category,
    total: sums.get(category) ?? 0,
    percentage: total > 0 ? ((sums.get(category) ?? 0) / total) * 100 : 0,
  })).filter((entry) => entry.total > 0)
    .sort((a, b) => b.total - a.total);
}

export function topCategory(expenses: Expense[]): CategoryTotal | null {
  const totals = categoryTotals(expenses);
  return totals.length > 0 ? totals[0] : null;
}

export interface MonthlyTotal {
  key: string; // e.g. 2026-07
  label: string; // e.g. Jul
  total: number;
}

export function monthlyTotals(expenses: Expense[], monthCount = 6): MonthlyTotal[] {
  const now = new Date();
  const months: MonthlyTotal[] = [];

  for (let i = monthCount - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    const label = new Intl.DateTimeFormat("en-US", { month: "short" }).format(date);
    months.push({ key, label, total: 0 });
  }

  const monthIndex = new Map(months.map((month, index) => [month.key, index]));

  for (const expense of expenses) {
    const key = expense.date.slice(0, 7);
    const index = monthIndex.get(key);
    if (index !== undefined) {
      months[index].total += expense.amount;
    }
  }

  return months;
}

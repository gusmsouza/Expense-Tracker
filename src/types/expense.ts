export const CATEGORIES = [
  "Food",
  "Transportation",
  "Entertainment",
  "Shopping",
  "Bills",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Expense {
  id: string;
  date: string; // ISO date string, e.g. 2026-07-01
  amount: number;
  category: Category;
  description: string;
  createdAt: string;
}

export type ExpenseInput = Omit<Expense, "id" | "createdAt">;

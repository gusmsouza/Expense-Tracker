"use client";

import type { Expense } from "@/types/expense";
import { CategoryBadge } from "@/components/CategoryBadge";
import { EmptyState } from "@/components/EmptyState";
import { formatCurrency, formatDate } from "@/lib/format";

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
}

export function ExpenseList({ expenses, onEdit, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <EmptyState
        title="No expenses found"
        description="Try adjusting your filters, or add a new expense to get started."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="hidden grid-cols-12 gap-4 border-b border-slate-100 bg-slate-50 px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500 sm:grid">
        <span className="col-span-2">Date</span>
        <span className="col-span-3">Category</span>
        <span className="col-span-4">Description</span>
        <span className="col-span-2 text-right">Amount</span>
        <span className="col-span-1" />
      </div>

      <ul className="divide-y divide-slate-100">
        {expenses.map((expense) => (
          <li
            key={expense.id}
            className="grid grid-cols-2 items-center gap-3 px-5 py-4 transition hover:bg-slate-50 sm:grid-cols-12 sm:gap-4"
          >
            <span className="col-span-2 text-sm text-slate-500 sm:col-span-2">
              {formatDate(expense.date)}
            </span>
            <span className="col-span-2 sm:col-span-3">
              <CategoryBadge category={expense.category} />
            </span>
            <span className="col-span-2 truncate text-sm text-slate-700 sm:col-span-4" title={expense.description}>
              {expense.description}
            </span>
            <span className="col-span-1 text-right text-sm font-semibold text-slate-900 sm:col-span-2">
              {formatCurrency(expense.amount)}
            </span>
            <span className="col-span-1 flex justify-end gap-1 sm:col-span-1">
              <button
                type="button"
                onClick={() => onEdit(expense)}
                aria-label={`Edit ${expense.description}`}
                className="rounded-md p-1.5 text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onDelete(expense)}
                aria-label={`Delete ${expense.description}`}
                className="rounded-md p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6h16Z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import type { Expense } from "@/types/expense";
import { useExpenses } from "@/context/ExpensesContext";
import { SummaryCards } from "@/components/SummaryCards";
import { CategoryBreakdownChart } from "@/components/CategoryBreakdownChart";
import { MonthlyTrendChart } from "@/components/MonthlyTrendChart";
import { ExpenseList } from "@/components/ExpenseList";
import { ExpenseFormModal } from "@/components/ExpenseFormModal";
import { DeleteExpenseDialog } from "@/components/DeleteExpenseDialog";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { EmptyState } from "@/components/EmptyState";

export default function DashboardPage() {
  const { expenses, isLoaded } = useExpenses();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | undefined>(undefined);
  const [deletingExpense, setDeletingExpense] = useState<Expense | null>(null);

  function openAddForm() {
    setEditingExpense(undefined);
    setIsFormOpen(true);
  }

  function openEditForm(expense: Expense) {
    setEditingExpense(expense);
    setIsFormOpen(true);
  }

  const recentExpenses = [...expenses]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">
            An overview of your spending habits and recent activity.
          </p>
        </div>
        <button
          type="button"
          onClick={openAddForm}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
          Add Expense
        </button>
      </div>

      {!isLoaded ? (
        <LoadingSkeleton />
      ) : expenses.length === 0 ? (
        <EmptyState
          title="No expenses yet"
          description="Start tracking your spending by adding your first expense."
          action={
            <button
              type="button"
              onClick={openAddForm}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
              Add your first expense
            </button>
          }
        />
      ) : (
        <>
          <SummaryCards expenses={expenses} />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <CategoryBreakdownChart expenses={expenses} />
            <MonthlyTrendChart expenses={expenses} />
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900">Recent Expenses</h2>
              <Link href="/expenses" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
                View all →
              </Link>
            </div>
            <ExpenseList
              expenses={recentExpenses}
              onEdit={openEditForm}
              onDelete={(expense) => setDeletingExpense(expense)}
            />
          </div>
        </>
      )}

      <ExpenseFormModal
        isOpen={isFormOpen}
        expense={editingExpense}
        onClose={() => setIsFormOpen(false)}
      />
      <DeleteExpenseDialog expense={deletingExpense} onClose={() => setDeletingExpense(null)} />
    </div>
  );
}

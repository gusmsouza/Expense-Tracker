"use client";

import { useMemo, useState } from "react";
import type { Expense } from "@/types/expense";
import { useExpenses } from "@/context/ExpensesContext";
import { useToast } from "@/context/ToastContext";
import { FilterBar, type Filters } from "@/components/FilterBar";
import { ExpenseList } from "@/components/ExpenseList";
import { ExpenseFormModal } from "@/components/ExpenseFormModal";
import { DeleteExpenseDialog } from "@/components/DeleteExpenseDialog";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { downloadCsv } from "@/lib/csv";

const DEFAULT_FILTERS: Filters = {
  search: "",
  category: "All",
  startDate: "",
  endDate: "",
  sort: "date-desc",
};

export default function ExpensesPage() {
  const { expenses, isLoaded } = useExpenses();
  const { showToast } = useToast();
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | undefined>(undefined);
  const [deletingExpense, setDeletingExpense] = useState<Expense | null>(null);

  const filteredExpenses = useMemo(() => {
    const search = filters.search.trim().toLowerCase();

    const result = expenses.filter((expense) => {
      if (search && !expense.description.toLowerCase().includes(search)) return false;
      if (filters.category !== "All" && expense.category !== filters.category) return false;
      if (filters.startDate && expense.date < filters.startDate) return false;
      if (filters.endDate && expense.date > filters.endDate) return false;
      return true;
    });

    result.sort((a, b) => {
      switch (filters.sort) {
        case "date-asc":
          return a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
        case "amount-desc":
          return b.amount - a.amount;
        case "amount-asc":
          return a.amount - b.amount;
        case "date-desc":
        default:
          return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
      }
    });

    return result;
  }, [expenses, filters]);

  function openAddForm() {
    setEditingExpense(undefined);
    setIsFormOpen(true);
  }

  function openEditForm(expense: Expense) {
    setEditingExpense(expense);
    setIsFormOpen(true);
  }

  function handleExport() {
    if (filteredExpenses.length === 0) {
      showToast("There are no expenses to export.", "error");
      return;
    }
    downloadCsv(filteredExpenses, "expenses.csv");
    showToast(`Exported ${filteredExpenses.length} expense${filteredExpenses.length === 1 ? "" : "s"} to CSV.`);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Expenses</h1>
          <p className="mt-1 text-sm text-slate-500">
            Search, filter, and manage every expense you&apos;ve logged.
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
      ) : (
        <>
          <FilterBar
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(DEFAULT_FILTERS)}
            onExport={handleExport}
            resultCount={filteredExpenses.length}
          />

          <ExpenseList
            expenses={filteredExpenses}
            onEdit={openEditForm}
            onDelete={(expense) => setDeletingExpense(expense)}
          />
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

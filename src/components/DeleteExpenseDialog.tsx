"use client";

import type { Expense } from "@/types/expense";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { useExpenses } from "@/context/ExpensesContext";
import { useToast } from "@/context/ToastContext";

interface DeleteExpenseDialogProps {
  expense: Expense | null;
  onClose: () => void;
}

export function DeleteExpenseDialog({ expense, onClose }: DeleteExpenseDialogProps) {
  const { deleteExpense } = useExpenses();
  const { showToast } = useToast();

  function handleConfirm() {
    if (!expense) return;
    deleteExpense(expense.id);
    showToast("Expense deleted.", "info");
    onClose();
  }

  return (
    <ConfirmDialog
      isOpen={expense !== null}
      title="Delete expense"
      message={
        expense
          ? `Are you sure you want to delete "${expense.description}"? This cannot be undone.`
          : ""
      }
      confirmLabel="Delete"
      onConfirm={handleConfirm}
      onCancel={onClose}
    />
  );
}

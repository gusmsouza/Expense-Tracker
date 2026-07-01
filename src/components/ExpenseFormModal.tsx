"use client";

import type { Expense, ExpenseInput } from "@/types/expense";
import { Modal } from "@/components/Modal";
import { ExpenseForm } from "@/components/ExpenseForm";
import { useExpenses } from "@/context/ExpensesContext";
import { useToast } from "@/context/ToastContext";

interface ExpenseFormModalProps {
  isOpen: boolean;
  expense?: Expense;
  onClose: () => void;
}

export function ExpenseFormModal({ isOpen, expense, onClose }: ExpenseFormModalProps) {
  const { addExpense, updateExpense } = useExpenses();
  const { showToast } = useToast();

  function handleSubmit(input: ExpenseInput) {
    if (expense) {
      updateExpense(expense.id, input);
      showToast("Expense updated successfully.");
    } else {
      addExpense(input);
      showToast("Expense added successfully.");
    }
    onClose();
  }

  return (
    <Modal title={expense ? "Edit Expense" : "Add Expense"} isOpen={isOpen} onClose={onClose}>
      <ExpenseForm initialExpense={expense} onSubmit={handleSubmit} onCancel={onClose} />
    </Modal>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { CATEGORIES, type Category, type Expense, type ExpenseInput } from "@/types/expense";
import { todayIso } from "@/lib/format";

interface ExpenseFormProps {
  initialExpense?: Expense;
  onSubmit: (input: ExpenseInput) => void;
  onCancel: () => void;
}

interface FormErrors {
  date?: string;
  amount?: string;
  category?: string;
  description?: string;
}

export function ExpenseForm({ initialExpense, onSubmit, onCancel }: ExpenseFormProps) {
  const [date, setDate] = useState(initialExpense?.date ?? todayIso());
  const [amount, setAmount] = useState(initialExpense ? String(initialExpense.amount) : "");
  const [category, setCategory] = useState<Category>(initialExpense?.category ?? "Food");
  const [description, setDescription] = useState(initialExpense?.description ?? "");
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};

    if (!date) {
      nextErrors.date = "Date is required.";
    }

    const parsedAmount = Number(amount);
    if (!amount.trim()) {
      nextErrors.amount = "Amount is required.";
    } else if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      nextErrors.amount = "Amount must be a positive number.";
    } else if (parsedAmount > 1_000_000) {
      nextErrors.amount = "Amount seems too large.";
    }

    if (!CATEGORIES.includes(category)) {
      nextErrors.category = "Please select a valid category.";
    }

    const trimmedDescription = description.trim();
    if (!trimmedDescription) {
      nextErrors.description = "Description is required.";
    } else if (trimmedDescription.length < 2) {
      nextErrors.description = "Description must be at least 2 characters.";
    } else if (trimmedDescription.length > 200) {
      nextErrors.description = "Description must be under 200 characters.";
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      date,
      amount: Math.round(Number(amount) * 100) / 100,
      category,
      description: description.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="expense-date" className="mb-1 block text-sm font-medium text-slate-700">
          Date
        </label>
        <input
          id="expense-date"
          type="date"
          value={date}
          max={todayIso()}
          onChange={(event) => setDate(event.target.value)}
          className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 outline-none transition focus:ring-2 focus:ring-indigo-500/40 ${
            errors.date ? "border-red-400" : "border-slate-200 focus:border-indigo-500"
          }`}
        />
        {errors.date && <p className="mt-1 text-xs text-red-600">{errors.date}</p>}
      </div>

      <div>
        <label htmlFor="expense-amount" className="mb-1 block text-sm font-medium text-slate-700">
          Amount
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-slate-400">
            $
          </span>
          <input
            id="expense-amount"
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0"
            placeholder="0.00"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className={`w-full rounded-lg border py-2 pl-7 pr-3 text-sm text-slate-900 outline-none transition focus:ring-2 focus:ring-indigo-500/40 ${
              errors.amount ? "border-red-400" : "border-slate-200 focus:border-indigo-500"
            }`}
          />
        </div>
        {errors.amount && <p className="mt-1 text-xs text-red-600">{errors.amount}</p>}
      </div>

      <div>
        <label htmlFor="expense-category" className="mb-1 block text-sm font-medium text-slate-700">
          Category
        </label>
        <select
          id="expense-category"
          value={category}
          onChange={(event) => setCategory(event.target.value as Category)}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="expense-description" className="mb-1 block text-sm font-medium text-slate-700">
          Description
        </label>
        <input
          id="expense-description"
          type="text"
          placeholder="e.g. Grocery shopping"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={200}
          className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 outline-none transition focus:ring-2 focus:ring-indigo-500/40 ${
            errors.description ? "border-red-400" : "border-slate-200 focus:border-indigo-500"
          }`}
        />
        {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          {initialExpense ? "Save changes" : "Add expense"}
        </button>
      </div>
    </form>
  );
}

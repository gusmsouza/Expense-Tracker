import type { Expense } from "@/types/expense";

function escapeCsvField(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function expensesToCsv(expenses: Expense[]): string {
  const header = ["Date", "Category", "Description", "Amount"];
  const rows = expenses.map((expense) => [
    expense.date,
    expense.category,
    escapeCsvField(expense.description),
    expense.amount.toFixed(2),
  ]);

  return [header, ...rows].map((row) => row.join(",")).join("\n");
}

export function downloadCsv(expenses: Expense[], filename = "expenses.csv"): void {
  const csv = expensesToCsv(expenses);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

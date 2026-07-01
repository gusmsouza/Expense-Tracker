import type { Expense } from "@/types/expense";
import { generateId } from "@/lib/id";

const STORAGE_KEY = "expense-tracker:expenses";
const SEED_FLAG_KEY = "expense-tracker:seeded";

function isoDaysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
}

function buildSeedExpenses(): Expense[] {
  const seed: Array<Omit<Expense, "id" | "createdAt">> = [
    { date: isoDaysAgo(2), amount: 42.5, category: "Food", description: "Groceries at Whole Foods" },
    { date: isoDaysAgo(4), amount: 18.0, category: "Transportation", description: "Uber to downtown" },
    { date: isoDaysAgo(6), amount: 65.0, category: "Entertainment", description: "Concert tickets" },
    { date: isoDaysAgo(9), amount: 120.0, category: "Bills", description: "Internet bill" },
    { date: isoDaysAgo(11), amount: 34.99, category: "Shopping", description: "New running shoes" },
    { date: isoDaysAgo(15), amount: 27.4, category: "Food", description: "Dinner with friends" },
    { date: isoDaysAgo(20), amount: 55.0, category: "Transportation", description: "Gas fill-up" },
    { date: isoDaysAgo(35), amount: 89.0, category: "Shopping", description: "Winter jacket" },
    { date: isoDaysAgo(40), amount: 150.0, category: "Bills", description: "Electricity bill" },
    { date: isoDaysAgo(48), amount: 22.0, category: "Entertainment", description: "Movie night" },
    { date: isoDaysAgo(60), amount: 15.75, category: "Other", description: "Pharmacy" },
  ];

  return seed.map((item) => ({
    ...item,
    id: generateId(),
    createdAt: new Date().toISOString(),
  }));
}

export function loadExpenses(): Expense[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as Expense[];
    }

    const alreadySeeded = window.localStorage.getItem(SEED_FLAG_KEY);
    if (!alreadySeeded) {
      const seeded = buildSeedExpenses();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      window.localStorage.setItem(SEED_FLAG_KEY, "1");
      return seeded;
    }

    return [];
  } catch (error) {
    console.error("Failed to load expenses from localStorage", error);
    return [];
  }
}

export function saveExpenses(expenses: Expense[]): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (error) {
    console.error("Failed to save expenses to localStorage", error);
    throw new Error("Could not save changes. Your browser storage might be full.");
  }
}

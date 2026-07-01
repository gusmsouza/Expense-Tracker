import type { Category } from "@/types/expense";

interface CategoryMeta {
  label: Category;
  color: string; // tailwind bg class
  textColor: string; // tailwind text class
  ring: string; // tailwind ring/border class
  hex: string; // for inline svg charts
  icon: string; // emoji icon, keeps the app dependency-free
}

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  Food: {
    label: "Food",
    color: "bg-orange-100",
    textColor: "text-orange-700",
    ring: "ring-orange-200",
    hex: "#f97316",
    icon: "🍔",
  },
  Transportation: {
    label: "Transportation",
    color: "bg-blue-100",
    textColor: "text-blue-700",
    ring: "ring-blue-200",
    hex: "#3b82f6",
    icon: "🚗",
  },
  Entertainment: {
    label: "Entertainment",
    color: "bg-purple-100",
    textColor: "text-purple-700",
    ring: "ring-purple-200",
    hex: "#a855f7",
    icon: "🎬",
  },
  Shopping: {
    label: "Shopping",
    color: "bg-pink-100",
    textColor: "text-pink-700",
    ring: "ring-pink-200",
    hex: "#ec4899",
    icon: "🛍️",
  },
  Bills: {
    label: "Bills",
    color: "bg-red-100",
    textColor: "text-red-700",
    ring: "ring-red-200",
    hex: "#ef4444",
    icon: "🧾",
  },
  Other: {
    label: "Other",
    color: "bg-slate-100",
    textColor: "text-slate-700",
    ring: "ring-slate-200",
    hex: "#64748b",
    icon: "📦",
  },
};

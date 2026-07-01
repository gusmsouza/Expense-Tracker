"use client";

import { CATEGORIES, type Category } from "@/types/expense";

export type SortOption = "date-desc" | "date-asc" | "amount-desc" | "amount-asc";

export interface Filters {
  search: string;
  category: Category | "All";
  startDate: string;
  endDate: string;
  sort: SortOption;
}

interface FilterBarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  onReset: () => void;
  onExport: () => void;
  resultCount: number;
}

export function FilterBar({ filters, onChange, onReset, onExport, resultCount }: FilterBarProps) {
  function update<K extends keyof Filters>(key: K, value: Filters[K]) {
    onChange({ ...filters, [key]: value });
  }

  const hasActiveFilters =
    filters.search !== "" ||
    filters.category !== "All" ||
    filters.startDate !== "" ||
    filters.endDate !== "";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <label htmlFor="search" className="mb-1 block text-xs font-medium text-slate-500">
            Search
          </label>
          <div className="relative">
            <svg
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" strokeLinecap="round" />
            </svg>
            <input
              id="search"
              type="text"
              placeholder="Search description..."
              value={filters.search}
              onChange={(event) => update("search", event.target.value)}
              className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
            />
          </div>
        </div>

        <div>
          <label htmlFor="category-filter" className="mb-1 block text-xs font-medium text-slate-500">
            Category
          </label>
          <select
            id="category-filter"
            value={filters.category}
            onChange={(event) => update("category", event.target.value as Filters["category"])}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
          >
            <option value="All">All categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="start-date" className="mb-1 block text-xs font-medium text-slate-500">
            From
          </label>
          <input
            id="start-date"
            type="date"
            value={filters.startDate}
            onChange={(event) => update("startDate", event.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
          />
        </div>

        <div>
          <label htmlFor="end-date" className="mb-1 block text-xs font-medium text-slate-500">
            To
          </label>
          <input
            id="end-date"
            type="date"
            value={filters.endDate}
            onChange={(event) => update("endDate", event.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
          />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
        <div className="flex items-center gap-3">
          <label htmlFor="sort" className="text-xs font-medium text-slate-500">
            Sort by
          </label>
          <select
            id="sort"
            value={filters.sort}
            onChange={(event) => update("sort", event.target.value as SortOption)}
            className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
          >
            <option value="date-desc">Newest first</option>
            <option value="date-asc">Oldest first</option>
            <option value="amount-desc">Amount: high to low</option>
            <option value="amount-asc">Amount: low to high</option>
          </select>
          <span className="text-xs text-slate-400">{resultCount} result{resultCount === 1 ? "" : "s"}</span>
        </div>

        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
            >
              Clear filters
            </button>
          )}
          <button
            type="button"
            onClick={onExport}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Export CSV
          </button>
        </div>
      </div>
    </div>
  );
}

import { SortDirection, SortField } from "@/types/employee";

interface SortControlProps {
  field: SortField;
  direction: SortDirection;
  onFieldChange: (field: SortField) => void;
  onToggleDirection: () => void;
}

export default function SortControl({
  field,
  direction,
  onFieldChange,
  onToggleDirection,
}: SortControlProps) {
  return (
    <div className="flex items-center gap-2">
      <select
        value={field}
        onChange={(e) => onFieldChange(e.target.value as SortField)}
        className="rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
      >
        <option value="name">Sort by name</option>
        <option value="age">Sort by age</option>
      </select>

      <button
        type="button"
        onClick={onToggleDirection}
        title={direction === "asc" ? "Ascending" : "Descending"}
        className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 text-slate-600 hover:bg-slate-50"
      >
        {direction === "asc" ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9M3 12h5m6 8V4m0 16l-4-4m4 4l4-4" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h5m-5 4h9m-9 4h13m-3 8V4m0 16l4-4m-4 4l-4-4" />
          </svg>
        )}
      </button>
    </div>
  );
}

type SortValue = "price-asc" | "price-desc" | "rating-desc"

export function SortSelect({
  value,
  onChange,
}: {
  value: SortValue
  onChange: (v: SortValue) => void
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-slate-700">Sort:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortValue)}
        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
      >
        <option value="rating-desc">Rating (high → low)</option>
        <option value="price-asc">Price (low → high)</option>
        <option value="price-desc">Price (high → low)</option>
      </select>
    </div>
  )
}

export type { SortValue }

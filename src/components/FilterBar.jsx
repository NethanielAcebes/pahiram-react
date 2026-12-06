function FilterBar({ search, setSearch, placeholder = "Search items...", category, setCategory, categories }) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-2">
      {/* Controlled input: value comes from state, onChange updates it */}
      <div className="flex min-w-48 flex-1 items-center rounded-full border border-cardline bg-card px-3 py-1.5">
        <i className="bi bi-search mr-2 text-muted"></i>
        <input
          type="text"
          placeholder={placeholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
        />
      </div>

      {/* Category tabs only show if a categories array was passed in */}
      {categories && (
        <div className="flex gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3 py-1 text-xs ${
                category === cat
                  ? "bg-mint font-semibold text-mint-ink"
                  : "border border-slate-600 text-slate-300 hover:bg-card"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default FilterBar;
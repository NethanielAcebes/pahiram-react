// This is the search bar and the category tabs. The tabs only show if categories are given.
function FilterBar({ search, setSearch, placeholder = "Search items...", category, setCategory, categories }) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-2">
      {/* The search box shows what you typed and updates as you type. */}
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

      {/* This draws one tab for each category. The selected tab is green. */}
      {categories && (
        <div className="flex gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3 py-1 text-xs ${
                category === cat ? "bg-mint font-semibold text-mint-ink" : "border border-outline text-soft hover:bg-card"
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
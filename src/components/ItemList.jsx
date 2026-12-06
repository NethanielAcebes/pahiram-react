import ItemCard from "./ItemCard";

// ItemList gets the filtered items plus the search/category state from App
function ItemList({ items, search, setSearch, category, setCategory, categories }) {
  return (
    <section>
      {/* Controlled search input: value comes from state, onChange updates it */}
      <div className="mb-4 flex flex-col gap-3 md:flex-row">
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg bg-card px-4 py-2 text-white outline-none md:w-1/2"
        />

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm ${
                category === cat
                  ? "bg-mint text-black"
                  : "bg-card text-gray-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* .map() renders one ItemCard per item, key must be unique */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <ItemCard
            key={item.id}
            name={item.name}
            owner={item.owner}
            category={item.category}
            status={item.status}
          />
        ))}
      </div>

      {items.length === 0 && (
        <p className="mt-4 text-gray-400">No items found.</p>
      )}
    </section>
  );
}

export default ItemList;
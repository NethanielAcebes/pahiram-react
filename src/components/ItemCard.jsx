// ItemCard receives one item's data through props (destructured)
function ItemCard({ name, owner, category, status }) {
  // Conditional styling: green badge if available, gray if borrowed
  const badge =
    status === "Available"
      ? "bg-mint text-black"
      : "bg-gray-600 text-white";

  return (
    <div className="rounded-xl bg-card p-4 shadow">
      <h3 className="text-lg font-semibold text-white">{name}</h3>
      <p className="text-sm text-gray-400">Owner: {owner}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-mint">{category}</span>
        <span className={`rounded-full px-3 py-1 text-xs ${badge}`}>
          {status}
        </span>
      </div>
    </div>
  );
}

export default ItemCard;
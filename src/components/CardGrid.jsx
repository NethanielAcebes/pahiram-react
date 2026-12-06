// Grid for the cards. "wide" gives 6 per row on big screens (Borrow), otherwise 4
function CardGrid({ columns, children }) {
  const big = columns === "wide" ? "min-[1400px]:grid-cols-6" : "xl:grid-cols-4";
  return (
    <div className={`mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 ${big}`}>
      {children}
    </div>
  );
}

export default CardGrid;
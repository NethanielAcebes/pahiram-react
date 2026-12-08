// This is the layout for the cards. It shows 1 card per row on phones,
// then 2, 3, and up to 6 on wide screens. Every page uses this same grid.
function CardGrid({ children }) {
  return (
    <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 min-[1400px]:grid-cols-6">
      {children}
    </div>
  );
}

export default CardGrid;
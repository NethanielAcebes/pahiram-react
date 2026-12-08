function CardGrid({ children }) {
  return (
    <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 min-[1400px]:grid-cols-6">
      {children}
    </div>
  );
}

export default CardGrid;
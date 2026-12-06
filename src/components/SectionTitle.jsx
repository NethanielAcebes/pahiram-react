// Section heading with the little number badge
function SectionTitle({ title, count }) {
  return (
    <h6 className="mb-2 font-bold">
      {title}
      {count !== undefined && (
        <span className="ml-2 rounded-full bg-tertiary px-2 py-0.5 text-xs">{count}</span>
      )}
    </h6>
  );
}

export default SectionTitle;
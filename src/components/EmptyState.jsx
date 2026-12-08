// This is the box that shows when a list is empty. The button is optional.
function EmptyState({ icon, title, text, buttonLabel, onButtonClick }) {
  return (
    <div className="mb-6 rounded-2xl border border-dashed border-tertiary bg-card px-4 py-8 text-center">
      <div className="mb-2 inline-flex h-14 w-14 items-center justify-center rounded-full bg-tertiary text-2xl text-muted">
        <i className={`bi ${icon}`}></i>
      </div>
      <h6 className="mb-1 font-bold">{title}</h6>
      <p className="mb-2 text-sm text-muted">{text}</p>
      {/* The button only shows if a label was given. */}
      {buttonLabel && (
        <button onClick={onButtonClick} className="rounded-full border border-soft px-3 py-1 text-sm hover:bg-tertiary">
          {buttonLabel}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
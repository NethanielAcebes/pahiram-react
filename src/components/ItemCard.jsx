// Fallback icon by category (items can also have their own icon)
const categoryIcons = {
  Tech: "bi-laptop",
  Academics: "bi-mortarboard-fill",
  Others: "bi-box-seam-fill",
};

function Chip({ icon, text }) {
  return (
    <span className="rounded bg-tertiary px-2 py-1 text-xs text-muted">
      <i className={`bi ${icon} mr-1`}></i>
      {text}
    </span>
  );
}

// Everything comes in through props: data to show and functions to call
function ItemCard({
  name, description, category, icon, date, time, location, badge,
  actionLabel, doneLabel, active, onAction, removeLabel, onRemove,
}) {
  return (
    <div className="card flex h-full flex-col p-4">
      <span className="mb-2 self-start rounded bg-tertiary px-2 py-0.5 text-xs font-semibold">
        {badge}
      </span>

      <div className="mb-2 flex aspect-video items-center justify-center rounded bg-tertiary text-3xl text-muted">
        <i className={`bi ${icon || categoryIcons[category]}`}></i>
      </div>

      <h6 className="mb-1 font-bold">{name}</h6>
      <p className="mb-2 text-sm text-muted">{description}</p>

      <div className="mb-3 flex flex-wrap gap-1">
        <Chip icon="bi-calendar-event" text={date} />
        {time && <Chip icon="bi-clock" text={time} />}
        <Chip icon="bi-geo-alt-fill" text={location} />
      </div>

      {/* Main button (Request to Borrow / Fulfill Request). active decides which label shows */}
      {actionLabel && (
        <button
          onClick={onAction}
          className={`mt-auto rounded-full py-1.5 text-sm font-semibold ${
            active
              ? "border border-mint text-mint"
              : "bg-mint text-mint-ink hover:bg-mint-hover"
          }`}
        >
          {active ? doneLabel : actionLabel}
        </button>
      )}

      {/* Cancel button for things you posted or accepted */}
      {onRemove && (
        <button
          onClick={onRemove}
          className="mt-auto rounded-full border border-red-400 py-1.5 text-sm font-semibold text-red-400 hover:bg-red-500/10"
        >
          {removeLabel}
        </button>
      )}
    </div>
  );
}

export default ItemCard;
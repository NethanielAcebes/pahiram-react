import { useState } from "react";

// Icon shown in the picture box, based on the item's category
const categoryIcons = {
  Tech: "bi-laptop",
  Academics: "bi-mortarboard-fill",
  Utility: "bi-umbrella-fill",
};

// Small gray label with an icon (date, time, location)
function Chip({ icon, text }) {
  return (
    <span className="rounded bg-tertiary px-2 py-1 text-xs text-muted">
      <i className={`bi ${icon} mr-1`}></i>
      {text}
    </span>
  );
}

// All the card's data comes in through props (destructured)
function ItemCard({ name, description, category, date, time, location, badge, showAction }) {
  // useState: toggle for the Request to Borrow button
  const [requested, setRequested] = useState(false);

  return (
    <div className="flex h-full flex-col rounded-2xl border border-cardline bg-card p-4">
      <span className="mb-2 self-start rounded bg-tertiary px-2 py-0.5 text-xs font-semibold">
        {badge}
      </span>

      <div className="mb-2 flex aspect-video items-center justify-center rounded bg-tertiary text-3xl text-muted">
        <i className={`bi ${categoryIcons[category]}`}></i>
      </div>

      <h6 className="mb-1 font-bold">{name}</h6>
      <p className="mb-2 text-sm text-muted">{description}</p>

      <div className="mb-3 flex flex-wrap gap-1">
        <Chip icon="bi-calendar-event" text={date} />
        {time && <Chip icon="bi-clock" text={time} />}
        <Chip icon="bi-geo-alt-fill" text={location} />
      </div>

      {/* Button only shows on available items, not on your own requests */}
      {showAction && (
        <button
          onClick={() => setRequested(!requested)}
          className={`mt-auto rounded-full py-1.5 text-sm font-semibold ${
            requested
              ? "border border-mint text-mint"
              : "bg-mint text-mint-ink hover:bg-mint-hover"
          }`}
        >
          {requested ? "Requested ✓ (tap to cancel)" : "Request to Borrow →"}
        </button>
      )}
    </div>
  );
}

export default ItemCard;
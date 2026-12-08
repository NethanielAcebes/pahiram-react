import { useState } from "react";
import ConfirmModal from "./ConfirmModal.jsx";

// backup icon per category (an item can also bring its own icon)
const categoryIcons = {
  Tech: "bi-laptop",
  Academics: "bi-mortarboard-fill",
  Others: "bi-box-seam-fill",
};

// small gray label (date, time, place)
function Chip({ icon, text }) {
  return (
    <span className="rounded bg-tertiary px-2 py-1 text-xs text-muted">
      <i className={`bi ${icon} mr-1`}></i>
      {text}
    </span>
  );
}

const redButton = "rounded-full border border-red-400 py-1.5 text-sm font-semibold text-red-400 hover:bg-red-500/10";

// One item card. It's reused on Borrow, Lend and Pending. Everything comes in as props:
//  - actionLabel / cancelLabel / active / onAction : the borrow or fulfill button (toggles)
//  - removeLabel / onRemove                        : cancel button for things I posted
//  - ownerName / onMessage                         : the "Message" button
function ItemCard({
  name, description, category, icon, date, time, location, badge,
  actionLabel, cancelLabel, active, onAction,
  removeLabel, onRemove,
  ownerName, onMessage,
}) {
  const [confirming, setConfirming] = useState(false); // is the "Are you sure?" open?

  // runs only after the user presses "Yes, cancel"
  const confirmCancel = () => {
    setConfirming(false);
    if (active) onAction(); // undo the borrow / fulfill
    else onRemove(); // remove the thing I posted
  };

  return (
    <div className="card flex h-full flex-col p-4">
      <span className="mb-2 self-start rounded bg-tertiary px-2 py-0.5 text-xs font-semibold">{badge}</span>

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

      {/* buttons at the bottom of the card (conditional rendering decides which ones show) */}
      <div className="mt-auto flex flex-col gap-2">
        {/* not requested yet: the normal button */}
        {actionLabel && !active && (
          <button onClick={onAction} className="rounded-full bg-mint py-1.5 text-sm font-semibold text-mint-ink hover:bg-mint-hover">
            {actionLabel}
          </button>
        )}

        {/* already requested: cancel (asks first) */}
        {actionLabel && active && (
          <button onClick={() => setConfirming(true)} className={redButton}>{cancelLabel}</button>
        )}

        {/* things I posted: cancel (asks first) */}
        {onRemove && (
          <button onClick={() => setConfirming(true)} className={redButton}>{removeLabel}</button>
        )}

        {/* message the owner, like Facebook Marketplace. Shows once I've requested the item */}
        {onMessage && (active || onRemove) && (
          <button onClick={onMessage} className="rounded-full border border-mint py-1.5 text-sm font-semibold text-mint hover:bg-tertiary">
            <i className="bi bi-chat-dots-fill mr-1"></i>
            Message {ownerName.split(" ")[0]}
          </button>
        )}
      </div>

      <ConfirmModal
        open={confirming}
        title="Cancel this?"
        text={`Are you sure you want to cancel “${name}”?`}
        confirmLabel="Yes, cancel"
        cancelLabel="Keep it"
        onConfirm={confirmCancel}
        onCancel={() => setConfirming(false)}
      />
    </div>
  );
}

export default ItemCard;
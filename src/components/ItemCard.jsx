import { useState } from "react";
import ConfirmModal from "./ConfirmModal";

// Each category has its own icon, in case an item doesn't have one.
const categoryIcons = {
  Tech: "bi-laptop",
  Academics: "bi-mortarboard-fill",
  Others: "bi-box-seam-fill",
};

// This is the small gray label for the date, time, and place.
function Chip({ icon, text }) {
  return (
    <span className="rounded bg-tertiary px-2 py-1 text-xs text-muted">
      <i className={`bi ${icon} mr-1`}></i>
      {text}
    </span>
  );
}

const redButton = "rounded-full border border-red-400 py-1.5 text-sm font-semibold text-red-400 hover:bg-red-500/10";

// This is one item card. I use it on the Borrow, Lend, and Pending pages.
// Everything it shows and does comes in as props:
//   actionLabel, cancelLabel, active, onAction = the Request or Fulfill button, and its Cancel version
//   removeLabel, onRemove = the Cancel button for things I posted
//   completeLabel, onComplete = the "Mark as Returned" button
//   ownerName, onMessage = the Message button
function ItemCard({
  name, description, category, icon, date, time, location, badge,
  actionLabel, cancelLabel, active, onAction,
  removeLabel, onRemove,
  completeLabel, onComplete,
  ownerName, onMessage,
}) {
  // These remember if each "Are you sure?" pop-up is open.
  const [confirming, setConfirming] = useState(false);
  const [confirmingDone, setConfirmingDone] = useState(false);

  // This runs after you press "Yes, cancel".
  // If I borrowed or fulfilled the item, it undoes that. Otherwise, it removes the item I posted.
  const confirmCancel = () => {
    setConfirming(false);
    if (active) onAction();
    else onRemove();
  };

  // This runs after you confirm the item is returned or completed.
  const confirmComplete = () => {
    setConfirmingDone(false);
    onComplete();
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

      {/* These are the buttons at the bottom of the card. */}
      <div className="mt-auto flex flex-col gap-2">
        {/* Not requested yet: show the normal button. */}
        {actionLabel && !active && (
          <button onClick={onAction} className="rounded-full bg-mint py-1.5 text-sm font-semibold text-mint-ink hover:bg-mint-hover">
            {actionLabel}
          </button>
        )}

        {/* Borrowed or fulfilled: this button confirms it's done. It asks first. */}
        {onComplete && (
          <button onClick={() => setConfirmingDone(true)} className="rounded-full bg-mint py-1.5 text-sm font-semibold text-mint-ink hover:bg-mint-hover">
            {completeLabel}
          </button>
        )}

        {/* Already requested: show the red Cancel button. It asks "Are you sure?" first. */}
        {actionLabel && active && (
          <button onClick={() => setConfirming(true)} className={redButton}>{cancelLabel}</button>
        )}

        {/* Posted by me: show a red Cancel button. It asks first too. */}
        {onRemove && (
          <button onClick={() => setConfirming(true)} className={redButton}>{removeLabel}</button>
        )}

        {/* After requesting, this Message button lets me chat with the owner, like Facebook Marketplace. */}
        {onMessage && (active || onRemove) && (
          <button onClick={onMessage} className="rounded-full border border-mint py-1.5 text-sm font-semibold text-mint hover:bg-tertiary">
            <i className="bi bi-chat-dots-fill mr-1"></i>
            Message {ownerName.split(" ")[0]}
          </button>
        )}
      </div>

      {/* This is the "Are you sure?" pop-up for cancelling. */}
      <ConfirmModal
        open={confirming}
        title="Cancel this?"
        text={`Are you sure you want to cancel “${name}”?`}
        confirmLabel="Yes, cancel"
        cancelLabel="Keep it"
        onConfirm={confirmCancel}
        onCancel={() => setConfirming(false)}
      />

      {/* This is the pop-up that confirms the item is done. It raises the trust score. */}
      <ConfirmModal
        open={confirmingDone}
        tone="good"
        title="Confirm this?"
        text={`Mark “${name}” as done? Your trust score will go up.`}
        confirmLabel="Yes, it's done"
        cancelLabel="Not yet"
        onConfirm={confirmComplete}
        onCancel={() => setConfirmingDone(false)}
      />
    </div>
  );
}

export default ItemCard;
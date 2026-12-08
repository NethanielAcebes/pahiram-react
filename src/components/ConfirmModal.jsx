// This is a pop-up that asks "Are you sure?".
// I use it for logging out, cancelling, deleting, and confirming a return.
// The red style is for dangerous actions. tone="good" makes it green.
function ConfirmModal({ open, title, text, confirmLabel, cancelLabel = "Go back", tone = "danger", onConfirm, onCancel }) {
  // If the pop-up is closed, nothing is shown.
  if (!open) return null;
  const good = tone === "good";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="card w-full max-w-sm p-5 text-center">
        <i className={`bi text-4xl ${good ? "bi-check-circle-fill text-mint" : "bi-exclamation-triangle-fill text-red-400"}`}></i>
        <h6 className="mb-1 mt-2 font-bold">{title}</h6>
        <p className="mb-4 text-sm text-muted">{text}</p>
        <div className="flex justify-center gap-2">
          <button onClick={onCancel} className="rounded-full border border-outline px-4 py-1.5 text-sm">
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold ${good ? "bg-mint text-mint-ink" : "bg-red-500 text-white"}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
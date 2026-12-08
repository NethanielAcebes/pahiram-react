// One reusable "Are you sure?" pop-up. Used for logout, cancelling items and deleting the account.
function ConfirmModal({ open, title, text, confirmLabel, cancelLabel = "Go back", onConfirm, onCancel }) {
  if (!open) return null; // conditional rendering: nothing is drawn while it's closed

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="card w-full max-w-sm p-5 text-center">
        <i className="bi bi-exclamation-triangle-fill text-4xl text-red-400"></i>
        <h6 className="mb-1 mt-2 font-bold">{title}</h6>
        <p className="mb-4 text-sm text-muted">{text}</p>
        <div className="flex justify-center gap-2">
          <button onClick={onCancel} className="rounded-full border border-outline px-4 py-1.5 text-sm">
            {cancelLabel}
          </button>
          <button onClick={onConfirm} className="rounded-full bg-red-500 px-4 py-1.5 text-sm font-semibold text-white">
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
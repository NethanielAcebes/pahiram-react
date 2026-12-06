import { useState } from "react";

const emptyForm = {
  name: "",
  category: "Tech",
  description: "",
  date: "",
  time: "",
  location: "",
};

const inputClass =
  "w-full rounded-md border border-line bg-page px-3 py-1.5 text-sm outline-none focus:border-mint";

// Label + input wrapper so we don't repeat ourselves
function Field({ label, children }) {
  return (
    <div className="mb-3">
      <label className="mb-1 block text-sm">{label}</label>
      {children}
    </div>
  );
}

function RequestModal({ open, onClose, onSubmit, categories }) {
  // Controlled form: one state object holds every input's value
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  // Conditional rendering: nothing is drawn while the modal is closed
  if (!open) return null;

  // Updates one field using the input's name attribute
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleClose = () => {
    setForm(emptyForm);
    setError("");
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page from reloading

    // Basic validation
    if (!form.name.trim() || !form.date || !form.location.trim()) {
      setError("Please fill in the item name, date, and location.");
      return;
    }

    onSubmit(form); // send the new request up to BorrowPage
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-cardline bg-card p-5"
      >
        <div className="mb-4 flex items-center justify-between">
          <h6 className="font-bold">Add a New Request</h6>
          <button type="button" onClick={handleClose} className="text-slate-400">
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <Field label="Item name">
          <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Scientific Calculator" className={inputClass} />
        </Field>

        <Field label="Category">
          <select name="category" value={form.category} onChange={handleChange} className={inputClass}>
            {categories
              .filter((c) => c !== "All")
              .map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
          </select>
        </Field>

        <Field label="Description">
          <textarea name="description" value={form.description} onChange={handleChange} rows="2" placeholder="Short description" className={inputClass} />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Pickup date">
            <input type="date" name="date" value={form.date} onChange={handleChange} className={`${inputClass} scheme-dark`} />
          </Field>
          <Field label="Time">
            <input name="time" value={form.time} onChange={handleChange} placeholder="09:00 - 12:00" className={inputClass} />
          </Field>
        </div>

        <Field label="Location">
          <input name="location" value={form.location} onChange={handleChange} placeholder="e.g. Library Lobby" className={inputClass} />
        </Field>

        {/* Shows only when there is an error */}
        {error && <p className="mb-3 text-sm text-red-400">{error}</p>}

        <div className="flex justify-end gap-2">
          <button type="button" onClick={handleClose} className="rounded-full border border-slate-600 px-4 py-1.5 text-sm text-slate-300">
            Cancel
          </button>
          <button type="submit" className="rounded-full bg-mint px-4 py-1.5 text-sm font-semibold text-mint-ink hover:bg-mint-hover">
            Post Request
          </button>
        </div>
      </form>
    </div>
  );
}

export default RequestModal;
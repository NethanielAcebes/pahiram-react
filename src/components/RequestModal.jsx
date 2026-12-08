import { useState } from "react";

const emptyForm = { name: "", category: "Tech", description: "", date: "", time: "", location: "" };
const inputClass = "w-full rounded-md border border-line bg-page px-3 py-1.5 text-sm outline-none focus:border-mint";

// This small helper draws a label with its input, so I don't repeat the same code.
function Field({ label, children }) {
  return (
    <div className="mb-3">
      <label className="mb-1 block text-sm">{label}</label>
      {children}
    </div>
  );
}

// This is the pop-up form for posting a request or offering an item.
function RequestModal({ open, onClose, onSubmit, categories, title, submitLabel }) {
  // This remembers what is typed in the form, and any error message.
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  // If the pop-up is closed, nothing is shown.
  if (!open) return null;

  // This updates the right box every time you type.
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // This clears the form and closes the pop-up.
  const close = () => {
    setForm(emptyForm);
    setError("");
    onClose();
  };

  // This runs when you submit. It checks the form first, then sends the data to App.
  const handleSubmit = (e) => {
    e.preventDefault(); // This stops the page from reloading.

    if (!form.name.trim() || !form.date || !form.location.trim()) {
      setError("Please fill in the item name, date, and location.");
      return;
    }
    onSubmit(form);
    close();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <form onSubmit={handleSubmit} className="card w-full max-w-md p-5">
        <div className="mb-4 flex items-center justify-between">
          <h6 className="font-bold">{title}</h6>
          <button type="button" onClick={close} className="text-muted"><i className="bi bi-x-lg"></i></button>
        </div>

        <Field label="Item name">
          <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Scientific Calculator" className={inputClass} />
        </Field>

        <Field label="Category">
          <select name="category" value={form.category} onChange={handleChange} className={inputClass}>
            {categories.filter((c) => c !== "All").map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Field>

        <Field label="Description">
          <textarea name="description" value={form.description} onChange={handleChange} rows="2" placeholder="Short description" className={inputClass} />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Pickup date">
            <input type="date" name="date" value={form.date} onChange={handleChange} className={inputClass} />
          </Field>
          <Field label="Time">
            <input name="time" value={form.time} onChange={handleChange} placeholder="09:00 - 12:00" className={inputClass} />
          </Field>
        </div>

        <Field label="Location">
          <input name="location" value={form.location} onChange={handleChange} placeholder="e.g. Library Lobby" className={inputClass} />
        </Field>

        {/* The error message only shows when something is missing. */}
        {error && <p className="mb-3 text-sm text-red-400">{error}</p>}

        <div className="flex justify-end gap-2">
          <button type="button" onClick={close} className="rounded-full border border-outline px-4 py-1.5 text-sm">Cancel</button>
          <button type="submit" className="rounded-full bg-mint px-4 py-1.5 text-sm font-semibold text-mint-ink hover:bg-mint-hover">{submitLabel}</button>
        </div>
      </form>
    </div>
  );
}

export default RequestModal;
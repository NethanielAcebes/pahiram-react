import { useState } from "react";

const inputClass = "w-full rounded-md border border-line bg-page px-3 py-1.5 text-sm outline-none focus:border-mint";

// This is the login and sign-up form.
function LoginPage({ onLogin }) {
  // This remembers what is typed in each box.
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const [error, setError] = useState("");

  // This updates the right box every time you type.
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // This runs when you click Continue.
  const handleSubmit = (e) => {
    e.preventDefault(); // This stops the page from reloading.

    // First, check that the email and password are valid.
    if (!form.email.includes("@") || form.password.length < 6) {
      setError("Enter a valid email and a password with at least 6 characters.");
      return;
    }

    // Then App decides if this is a login or a new account.
    // It sends back an error message if something is wrong.
    const result = onLogin(form.firstName, form.lastName, form.email);
    if (result) setError(result);
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <form onSubmit={handleSubmit} className="card w-full max-w-sm p-6">
        <h4 className="mb-1 text-center text-3xl font-bold">Pahiram</h4>
        <p className="mb-4 text-center text-sm text-muted">Log in, or use a new email to create an account.</p>

        <div className="mb-1 grid grid-cols-2 gap-2">
          <div>
            <label className="mb-1 block text-sm font-semibold">First name</label>
            <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="Maria" className={inputClass} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold">Last name</label>
            <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Santos" className={inputClass} />
          </div>
        </div>
        <p className="mb-3 text-xs text-muted">Names are only needed for new accounts.</p>

        <div className="mb-3">
          <label className="mb-1 block text-sm font-semibold">Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass} />
        </div>

        <div className="mb-3">
          <label className="mb-1 block text-sm font-semibold">Password</label>
          <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="At least 6 characters" className={inputClass} />
        </div>

        {/* The error message only shows when there is an error. */}
        {error && <p className="mb-3 text-sm text-red-400">{error}</p>}

        <button type="submit" className="w-full rounded-full bg-mint py-1.5 text-sm font-semibold text-mint-ink hover:bg-mint-hover">
          Continue
        </button>
        <p className="mt-3 text-center text-xs text-muted">Demo login: passwords are not saved or checked.</p>
      </form>
    </div>
  );
}

export default LoginPage;
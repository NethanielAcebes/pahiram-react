import { useState } from "react";

const inputClass = "w-full rounded-md border border-line bg-page px-3 py-1.5 text-sm outline-none focus:border-mint";

function LoginPage({ onLogin }) {
  // Controlled form: the typed values live in state
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page from reloading

    // Basic validation
    if (!form.email.includes("@") || form.password.length < 6) {
      setError("Enter a valid email and a password with at least 6 characters.");
      return;
    }

    // App checks the email. It sends back an error message, or "" if it worked
    const result = onLogin(form.name, form.email);
    if (result) setError(result);
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <form onSubmit={handleSubmit} className="card w-full max-w-sm p-6">
        <h4 className="mb-1 text-center text-3xl font-bold">Pahiram</h4>
        <p className="mb-4 text-center text-sm text-muted">
          Log in, or use a new email to create an account.
        </p>

        <div className="mb-3">
          <label className="mb-1 block text-sm font-semibold">Full name (new accounts only)</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Maria Santos" className={inputClass} />
        </div>

        <div className="mb-3">
          <label className="mb-1 block text-sm font-semibold">Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass} />
        </div>

        <div className="mb-3">
          <label className="mb-1 block text-sm font-semibold">Password</label>
          <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="At least 6 characters" className={inputClass} />
        </div>

        {/* Only shows when there's an error */}
        {error && <p className="mb-3 text-sm text-red-400">{error}</p>}

        <button type="submit" className="w-full rounded-full bg-mint py-1.5 text-sm font-semibold text-mint-ink hover:bg-mint-hover">
          Continue
        </button>

        <p className="mt-3 text-center text-xs text-muted">
          Demo login: passwords are not saved or checked.
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
import { useState } from "react";

const majors = ["Information Technology", "Computer Science", "Engineering", "Business"];
const inputClass = "w-full rounded-md border border-line bg-page px-3 py-1.5 text-sm outline-none focus:border-mint";
const labelClass = "mb-1 block text-sm font-semibold";

// This is the Profile page. The profile is kept in App,
// so when I save here, the Dashboard, Settings, and Peers update too.
// The trust score, the counts, and the history also come from App.
function ProfilePage({ profile, setProfile, notify, trustScore, history, borrowedCount, fulfilledCount }) {
  // This remembers what is typed in the form, and the message under it.
  const [form, setForm] = useState(profile);
  const [message, setMessage] = useState("");

  // This updates the right box every time you type.
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // This runs when I click Save Changes. Both names are required.
  const handleSave = () => {
    if (!form.firstName.trim() || !form.lastName.trim()) {
      setMessage("First name and last name are required.");
      return;
    }
    setProfile({ ...form, avatar: profile.avatar });
    setMessage("Changes saved.");
    notify("Your profile was updated.");
  };

  // This runs when I click Cancel. It throws away what I typed.
  const handleCancel = () => {
    setForm(profile);
    setMessage("");
  };

  // This changes my profile photo. FileReader turns the picture into text so it can be saved.
  const handleAvatar = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 500000) {
      setMessage("Please choose an image under 500 KB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setProfile({ ...profile, avatar: reader.result });
      notify("Your profile photo was updated.");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* Left side: the profile card. It shows my saved profile. */}
      <div className="card p-4 text-center lg:col-span-3">
        <div className="relative mx-auto mb-2 inline-block">
          {profile.avatar ? (
            <img src={profile.avatar} alt="Profile" className="h-20 w-20 rounded-full object-cover" />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-mint text-4xl text-mint-ink">
              <i className="bi bi-person-fill"></i>
            </div>
          )}
          {/* The camera button opens a hidden file picker. */}
          <label className="absolute bottom-0 right-0 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-outline bg-sidebar text-xs text-mint">
            <i className="bi bi-camera-fill"></i>
            <input type="file" accept="image/*" className="hidden" onChange={handleAvatar} />
          </label>
        </div>

        <h6 className="mb-1 font-bold">{profile.firstName} {profile.lastName}</h6>
        <p className="mb-1 text-xs text-muted">{profile.email}</p>
        <span className="mb-2 inline-block rounded bg-[#051b11] px-2 py-0.5 text-xs text-[#75b798]">{profile.major}</span>
        <p className="mb-2 text-left text-sm text-muted">{profile.bio}</p>

        {/* These counts go up every time I confirm a return or a completed request. */}
        <div className="mb-3 rounded-xl bg-tertiary p-2 text-left text-sm">
          <div className="flex justify-between"><span>Items Fulfilled</span><span>{fulfilledCount}</span></div>
          <div className="flex justify-between"><span>Items Borrowed</span><span>{borrowedCount}</span></div>
        </div>

        {/* This is the trust score with its progress bar. Each completed transaction adds 20 points. */}
        <div className="rounded-xl border border-line p-3">
          <div className="mb-1 text-sm font-bold text-muted">TRUST SCORE</div>
          <div className="text-3xl font-bold">{trustScore}<small className="text-base text-muted">/100</small></div>
          <div className="my-2 h-2 overflow-hidden rounded-full bg-tertiary">
            <div className="h-full bg-green-600" style={{ width: `${trustScore}%` }}></div>
          </div>
          <small className="text-muted">
            {trustScore === 0 ? "No ratings yet" : "Based on completed transactions"}
          </small>
        </div>
      </div>

      {/* Right side: the form where I edit my profile. */}
      <div className="card p-4 lg:col-span-9">
        <h6 className="font-bold">Profile Settings</h6>
        <p className="mb-3 text-sm text-muted">Update your personal information.</p>

        <div className="mb-2 grid gap-2 md:grid-cols-2">
          <div>
            <label className={labelClass}>First Name</label>
            <input name="firstName" value={form.firstName} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Last Name</label>
            <input name="lastName" value={form.lastName} onChange={handleChange} className={inputClass} />
          </div>
        </div>

        <div className="mb-2">
          <label className={labelClass}>Department / Major</label>
          <select name="major" value={form.major} onChange={handleChange} className={inputClass}>
            {majors.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

        <div className="mb-3">
          <label className={labelClass}>Bio / Description</label>
          <textarea name="bio" value={form.bio} onChange={handleChange} rows="3" className={inputClass} />
        </div>

        {message && <p className="mb-2 text-sm text-mint">{message}</p>}

        <div className="mb-6 flex justify-end gap-2">
          <button onClick={handleCancel} className="rounded-full border border-outline px-4 py-1 text-sm">Cancel</button>
          <button onClick={handleSave} className="rounded-full bg-mint px-4 py-1 text-sm font-semibold text-mint-ink hover:bg-mint-hover">Save Changes</button>
        </div>

        {/* This is the list of completed transactions, newest first. */}
        <h6 className="font-bold">Transaction History</h6>
        {history.length === 0 ? (
          <p className="my-4 text-center text-sm text-muted">No transaction history yet.</p>
        ) : (
          <ul className="mt-2 space-y-2 text-sm">
            {history.map((h) => (
              <li key={h.id} className="flex justify-between gap-3 rounded-lg bg-tertiary px-3 py-2">
                <span>{h.text}</span>
                <span className="shrink-0 text-muted">{h.date}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default ProfilePage;
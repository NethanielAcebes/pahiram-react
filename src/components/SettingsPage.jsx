import { useState } from "react";
import ConfirmModal from "./ConfirmModal.jsx";

// the 6 themes. The gradient is just the little preview swatch
const themes = [
  { name: "Light", gradient: "linear-gradient(115deg, #f8fafc 50%, #6ee7b7 50%)" },
  { name: "Dark", gradient: "linear-gradient(115deg, #0f172a 50%, #6ee7b7 50%)" },
  { name: "Ocean", gradient: "linear-gradient(115deg, #0c4a6e 50%, #0ea5e9 50%)" },
  { name: "Forest", gradient: "linear-gradient(115deg, #14532d 50%, #16a34a 50%)" },
  { name: "Sunset", gradient: "linear-gradient(115deg, #7c2d12 50%, #f97316 50%)" },
  { name: "Midnight", gradient: "linear-gradient(115deg, #1e1b4b 50%, #a78bfa 50%)" },
];

function SettingsPage({ theme, setTheme, profile, notify, onDeleteAccount }) {
  const [confirming, setConfirming] = useState(false); // is the delete "Are you sure?" open?

  const handleTheme = (name) => {
    if (name === theme) return;
    setTheme(name); // App applies it to the whole site
    notify(`Theme changed to ${name}.`);
  };

  // account info comes from the profile, so it updates when I edit my profile
  const account = [
    { label: "Email", value: profile.email },
    { label: "Full Name", value: `${profile.firstName} ${profile.lastName}` },
    { label: "Major", value: profile.major },
    { label: "Member Since", value: profile.joined },
  ];

  return (
    <div>
      <h4 className="mb-1 text-2xl font-bold">Settings</h4>
      <p className="mb-3 text-sm text-muted">Customize your experience and manage your account.</p>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card p-4">
          <h6 className="font-bold"><i className="bi bi-palette-fill mr-2 text-mint"></i>Appearance</h6>
          <p className="mb-3 text-sm text-muted">Choose a color theme for the interface.</p>
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            {themes.map((t) => (
              <button
                key={t.name}
                onClick={() => handleTheme(t.name)}
                className={`rounded-xl border p-2 ${theme === t.name ? "border-mint bg-tertiary/60" : "border-transparent"}`}
              >
                <div className="mb-1 h-12 rounded-[0.6rem]" style={{ background: t.gradient }}></div>
                {t.name}
              </button>
            ))}
          </div>
        </div>

        <div className="card p-4">
          <h6 className="font-bold"><i className="bi bi-person-fill mr-2 text-mint"></i>Account Information</h6>
          <p className="mb-3 text-sm text-muted">Your current account details on this device.</p>
          {account.map((row, i) => (
            <div key={row.label} className={`flex justify-between py-2 text-sm ${i < account.length - 1 ? "border-b border-line" : ""}`}>
              <span className="text-muted">{row.label}</span>
              <strong>{row.value}</strong>
            </div>
          ))}
        </div>
      </div>

      {/* danger zone */}
      <div className="mt-4 rounded-xl border border-[#842029] bg-[#2c0b0e] p-4 text-[#ea868f]">
        <h6 className="mb-1 font-bold"><i className="bi bi-exclamation-triangle-fill mr-2"></i>Danger Zone</h6>
        <p className="mb-2 text-sm">
          Permanently delete your account. Your listings will be removed, active transactions cancelled, and chats cleared. This cannot be undone.
        </p>
        <button onClick={() => setConfirming(true)} className="rounded-full bg-red-500 px-3 py-1 text-sm text-white">
          <i className="bi bi-person-x-fill mr-1"></i>Delete My Account
        </button>
      </div>

      <ConfirmModal
        open={confirming}
        title="Delete your account?"
        text="This will remove your listings, cancel active transactions, and clear your chats. This cannot be undone."
        confirmLabel="Yes, delete my account"
        cancelLabel="Cancel"
        onConfirm={onDeleteAccount}
        onCancel={() => setConfirming(false)}
      />
    </div>
  );
}

export default SettingsPage;
import { useState } from "react";

function TopBar({ onMenuClick }) {
  // useState: is the bell dropdown open or closed?
  const [bellOpen, setBellOpen] = useState(false);

  return (
    <header className="flex items-center border-b border-line px-6 py-3">
      {/* Burger button: only visible on phones, opens the sidebar */}
      <button
        className="rounded-md border border-slate-600 px-2.5 py-1 text-slate-400 lg:hidden"
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        <i className="bi bi-list"></i>
      </button>

      {/* Bell button (ml-auto pushes it to the right) */}
      <div className="relative ml-auto">
        <button
          onClick={() => setBellOpen(!bellOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-600 text-slate-300 hover:bg-card"
          aria-label="Notifications"
        >
          <i className="bi bi-bell-fill"></i>
        </button>

        {/* Conditional rendering: the dropdown only shows when bellOpen is true */}
        {bellOpen && (
          <div className="absolute right-0 z-20 mt-2 w-56 rounded-lg border border-cardline bg-card px-4 py-3 text-sm text-muted shadow-lg">
            No notifications yet.
          </div>
        )}
      </div>
    </header>
  );
}

export default TopBar;
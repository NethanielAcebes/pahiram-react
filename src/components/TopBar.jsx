import { useState } from "react";

// This is the top bar. It has the menu button for phones and the notification bell.
function TopBar({ onMenuClick, notifications, onClear, onMarkRead }) {
  // This remembers if the bell list is open or closed.
  const [bellOpen, setBellOpen] = useState(false);

  // This counts the notifications I haven't seen yet.
  const unread = notifications.filter((n) => !n.read).length;

  // Clicking the bell opens or closes the list. When I close it, everything counts as seen.
  const toggleBell = () => {
    if (bellOpen) onMarkRead();
    setBellOpen(!bellOpen);
  };

  return (
    <header className="flex items-center border-b border-line px-6 py-3">
      {/* This menu button only shows on phones. */}
      <button className="rounded-md border border-outline px-2.5 py-1 text-muted lg:hidden" onClick={onMenuClick} aria-label="Open menu">
        <i className="bi bi-list"></i>
      </button>

      <div className="relative ml-auto">
        <button
          onClick={toggleBell}
          className="relative flex h-9 w-9 items-center justify-center rounded-full border border-outline text-soft hover:bg-card"
          aria-label="Notifications"
        >
          <i className="bi bi-bell-fill"></i>
          {/* The red number only shows for unseen notifications, and hides while the list is open. */}
          {!bellOpen && unread > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
              {unread}
            </span>
          )}
        </button>

        {/* The notification list only shows after you click the bell. */}
        {bellOpen && (
          <div className="absolute right-0 z-20 mt-2 w-72 rounded-lg border border-cardline bg-card shadow-lg">
            <div className="flex items-center justify-between border-b border-cardline px-4 py-2 text-sm">
              <strong>Notifications</strong>
              {notifications.length > 0 && (
                <button onClick={onClear} className="text-xs text-mint">Clear all</button>
              )}
            </div>

            {notifications.length === 0 ? (
              <p className="px-4 py-3 text-sm text-muted">No notifications yet.</p>
            ) : (
              <ul className="max-h-72 overflow-y-auto">
                {/* New (unseen) notifications have a slightly lighter background. */}
                {notifications.map((n) => (
                  <li key={n.id} className={`border-b border-line px-4 py-2 text-sm last:border-b-0 ${n.read ? "" : "bg-tertiary/60"}`}>
                    {n.text}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default TopBar;
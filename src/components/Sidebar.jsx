// This is the menu on the left. The links and buttons come from App as props.
function Sidebar({ links, active, onSelect, open, onClose, onLogout }) {
  return (
    <>
      {/* On phones, this dark layer shows behind the menu. Clicking it closes the menu. */}
      {open && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={onClose} />}

      {/* The menu slides in on phones and always stays visible on big screens. */}
      <aside
        className={`fixed left-0 top-0 z-40 flex h-full w-60 flex-col border-r border-line bg-sidebar px-4 py-5 transition-transform duration-200 lg:sticky lg:h-screen lg:shrink-0 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* This is the logo, and an X button that only shows on phones. */}
        <div className="mb-6 flex items-center justify-between px-2">
          <span className="text-2xl font-bold">Pahiram</span>
          <button className="text-muted lg:hidden" onClick={onClose} aria-label="Close menu">
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        {/* This draws one menu button for each link. Each button needs its own unique key. */}
        <nav className="flex flex-col gap-1">
          {links.map((link) => (
            <button
              key={link.name}
              onClick={() => {
                // Go to that page, then close the menu on phones.
                onSelect(link.name);
                onClose();
              }}
              className={`flex items-center rounded-full px-4 py-2.5 text-left ${
                active === link.name ? "bg-mint font-semibold text-mint-ink" : "text-soft hover:bg-card"
              }`}
            >
              <i className={`bi ${link.icon} mr-2`}></i>
              {link.name}
            </button>
          ))}
        </nav>

        {/* The Logout button stays at the bottom of the menu. */}
        <div className="mt-auto border-t border-line pt-3">
          <button onClick={onLogout} className="flex items-center px-4 py-2 text-red-500">
            <i className="bi bi-box-arrow-left mr-2"></i>Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
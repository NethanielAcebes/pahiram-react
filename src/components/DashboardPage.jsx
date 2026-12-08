// This is the home page. The name, the numbers, and the activity all come from App as props.
function DashboardPage({ onNavigate, profile, notifications, offers, requests, borrowing, fulfilling }) {
  // These are my upcoming pickups: what I'm borrowing and what I'm lending.
  const schedule = [...borrowing, ...fulfilling];

  // These are the three number boxes. Each one is drawn with .map().
  const stats = [
    { icon: "bi-box2-heart-fill", label: "Active Lends", count: fulfilling.length, page: "Lend" },
    { icon: "bi-hand-index-thumb-fill", label: "Active Borrows", count: borrowing.length, page: "Borrow" },
    { icon: "bi-clock-fill", label: "Pending Requests", count: offers.length + requests.length, page: "Pending" },
  ];

  return (
    <div>
      {/* This is the green banner. The name comes from my profile, so it changes when I edit it. */}
      <section className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[1.25rem] bg-linear-to-br from-mint to-mint-end p-6 text-mint-ink">
        <div>
          <h4 className="mb-1 text-2xl font-bold">Hey there, {profile.firstName}!</h4>
          <p className="text-sm">Ready to share or borrow something today?</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => onNavigate("Lend")} className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-900">
            <i className="bi bi-plus-circle-fill mr-1"></i>Offer
          </button>
          <button onClick={() => onNavigate("Borrow")} className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-900">
            <i className="bi bi-search mr-1"></i>Browse
          </button>
        </div>
      </section>

      <div className="mb-4 grid gap-4 md:grid-cols-2">
        {/* This card shows my latest notifications. */}
        <div className="card p-4">
          <div className="mb-4 flex items-center justify-between">
            <h6 className="font-bold"><i className="bi bi-bell-fill mr-2"></i>Recent Activity</h6>
            <small className="text-muted">{notifications.length} updates</small>
          </div>
          {notifications.length === 0 ? (
            <p className="mb-3 text-center text-sm text-muted">No notifications yet. Your activity will show up here.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {notifications.slice(0, 5).map((n) => (
                <li key={n.id} className="rounded-lg bg-tertiary px-3 py-2">{n.text}</li>
              ))}
            </ul>
          )}
        </div>

        {/* This card shows my upcoming pickups. */}
        <div className="card p-4">
          <div className="mb-4 flex items-center justify-between">
            <h6 className="font-bold"><i className="bi bi-calendar-event mr-2"></i>Upcoming Schedule</h6>
            <small className="text-muted">Next 7 days</small>
          </div>
          {schedule.length === 0 ? (
            <p className="mb-3 text-center text-sm text-muted">No scheduled pickups yet.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {schedule.map((item) => (
                <li key={item.id} className="rounded-lg bg-tertiary px-3 py-2">
                  <strong>{item.name}</strong>
                  <span className="text-muted"> · {item.date} · {item.location}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* These are the number boxes. Clicking one opens that page. */}
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((s) => (
          <button key={s.label} onClick={() => onNavigate(s.page)} className="card py-4 text-center">
            <i className={`bi ${s.icon} text-2xl text-muted`}></i>
            <div className="text-3xl font-bold">{s.count}</div>
            <small className="text-muted">{s.label}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

export default DashboardPage;
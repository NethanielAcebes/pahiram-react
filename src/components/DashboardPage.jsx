// Data for the cards as arrays of objects
const infoCards = [
  { icon: "bi-bell-fill", title: "Recent Activity", meta: "0 updates", empty: "No notifications yet. Your activity will show up here." },
  { icon: "bi-calendar-event", title: "Upcoming Schedule", meta: "Next 7 days", empty: "No scheduled pickups yet." },
];

const stats = [
  { icon: "bi-box2-heart-fill", label: "Active Lends", count: 0, page: "Lend" },
  { icon: "bi-hand-index-thumb-fill", label: "Active Borrows", count: 0, page: "Borrow" },
  { icon: "bi-clock-fill", label: "Pending Requests", count: 0, page: "Pending" },
];

// onNavigate comes from App so the buttons can switch pages
function DashboardPage({ onNavigate }) {
  return (
    <div>
      {/* Green banner */}
      <section className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[1.25rem] bg-linear-to-br from-mint to-teal-300 p-6 text-mint-ink">
        <div>
          <h4 className="mb-1 text-2xl font-bold text-emerald-800">Hey there, Nethaniel!</h4>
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

      {/* Two cards side by side */}
      <div className="mb-4 grid gap-4 md:grid-cols-2">
        {infoCards.map((c) => (
          <div key={c.title} className="card p-4">
            <div className="mb-4 flex items-center justify-between">
              <h6 className="font-bold"><i className={`bi ${c.icon} mr-2`}></i>{c.title}</h6>
              <small className="text-muted">{c.meta}</small>
            </div>
            <p className="mb-3 text-center text-sm text-muted">{c.empty}</p>
          </div>
        ))}
      </div>

      {/* Three number boxes: clicking one opens that page */}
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
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import BorrowPage from "./components/BorrowPage";
import EmptyState from "./components/EmptyState";
// Menu links as an array of objects (same pages and icons as the Bootstrap version)
const links = [
  { name: "Dashboard", icon: "bi-grid-fill" },
  { name: "Pending", icon: "bi-clock-fill" },
  { name: "Lend", icon: "bi-box2-heart-fill" },
  { name: "Borrow", icon: "bi-hand-index-thumb-fill" },
  { name: "Peers", icon: "bi-people-fill" },
  { name: "Messages", icon: "bi-chat-dots-fill" },
  { name: "Profile", icon: "bi-person-circle" },
  { name: "Settings", icon: "bi-gear-fill" },
];

function App() {
  // State lives here so Sidebar and TopBar can share it (lifting state up)
  const [page, setPage] = useState("Borrow");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      <Sidebar
        links={links}
        active={page}
        onSelect={setPage}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <div className="min-w-0 flex-1">
        <TopBar onMenuClick={() => setMenuOpen(true)} />
        <main className="p-6">
          {/* Only the Borrow page is rebuilt so far */}
          {page === "Borrow" ? (
            <BorrowPage />
          ) : (
            <EmptyState
              icon="bi-tools"
              title={`${page} page`}
              text="This page is not rebuilt in React yet."
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
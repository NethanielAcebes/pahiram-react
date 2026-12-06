import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import DashboardPage from "./components/DashboardPage";
import PendingPage from "./components/PendingPage";
import LendPage from "./components/LendPage";
import BorrowPage from "./components/BorrowPage";
import PeersPage from "./components/PeersPage";
import MessagesPage from "./components/MessagesPage";
import ProfilePage from "./components/ProfilePage";
import SettingsPage from "./components/SettingsPage";

// Menu links as an array of objects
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

// Page name -> page component
const pages = {
  Dashboard: DashboardPage,
  Pending: PendingPage,
  Lend: LendPage,
  Borrow: BorrowPage,
  Peers: PeersPage,
  Messages: MessagesPage,
  Profile: ProfilePage,
  Settings: SettingsPage,
};

function App() {
  // State lives here so Sidebar, TopBar and the pages can share it (lifting state up)
  const [page, setPage] = useState("Dashboard");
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
          {/* .map() renders every page, but only the current one is visible.
              Hidden pages keep their state (like your posted requests) */}
          {Object.entries(pages).map(([name, Page]) => (
            <div key={name} hidden={page !== name}>
              <Page onNavigate={setPage} />
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}

export default App;
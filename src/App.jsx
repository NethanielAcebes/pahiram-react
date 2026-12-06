import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import LoginPage from "./components/LoginPage";
import DashboardPage from "./components/DashboardPage";
import PendingPage from "./components/PendingPage";
import LendPage from "./components/LendPage";
import BorrowPage from "./components/BorrowPage";
import PeersPage from "./components/PeersPage";
import MessagesPage from "./components/MessagesPage";
import ProfilePage from "./components/ProfilePage";
import SettingsPage from "./components/SettingsPage";
import { autoReplies } from "./data";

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
  // All the shared state lives here (lifting state up) and goes down to the pages through props
  const [page, setPage] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(true);
  const [theme, setTheme] = useState("Dark");
  const [profile, setProfile] = useState({
    firstName: "Nethaniel",
    lastName: "Acebes",
    major: "Information Technology",
    bio: "Hi po",
    avatar: null,
  });
  const [notifications, setNotifications] = useState([]);
  const [toast, setToast] = useState(null);
  const [requests, setRequests] = useState([]); // requests I posted
  const [offers, setOffers] = useState([]); // items I offered
  const [borrowing, setBorrowing] = useState([]); // items I asked to borrow
  const [fulfilling, setFulfilling] = useState([]); // community requests I'm fulfilling
  const [chats, setChats] = useState({}); // { peerId: [messages] }
  const [activeChat, setActiveChat] = useState(null);
  const [deleted, setDeleted] = useState(false);

  // useEffect: whenever the theme changes, put it on the <html> tag (the CSS reads it)
  useEffect(() => {
    document.documentElement.dataset.theme = theme.toLowerCase();
  }, [theme]);

  // Adds a notification (bell + dashboard) and shows a toast for 3 seconds
  const notify = (text) => {
    const id = Date.now() + Math.random();
    setNotifications((prev) => [{ id, text }, ...prev]);
    setToast({ id, text });
    setTimeout(() => setToast((cur) => (cur && cur.id === id ? null : cur)), 3000);
  };

  const addRequest = (data) => {
    setRequests([...requests, { id: Date.now(), ...data }]);
    notify(`You posted a request for “${data.name}”.`);
  };
  const cancelRequest = (item) => {
    setRequests(requests.filter((r) => r.id !== item.id));
    notify(`You cancelled your request for “${item.name}”.`);
  };

  const addOffer = (data) => {
    setOffers([...offers, { id: Date.now(), ...data }]);
    notify(`You offered “${data.name}”.`);
  };
  const cancelOffer = (item) => {
    setOffers(offers.filter((o) => o.id !== item.id));
    notify(`You cancelled your offer for “${item.name}”.`);
  };

  const toggleBorrow = (item) => {
    if (borrowing.some((b) => b.id === item.id)) {
      setBorrowing(borrowing.filter((b) => b.id !== item.id));
      notify(`You cancelled your request to borrow “${item.name}”.`);
    } else {
      setBorrowing([...borrowing, item]);
      notify(`You requested to borrow “${item.name}”.`);
    }
  };

  const toggleFulfill = (item) => {
    if (fulfilling.some((f) => f.id === item.id)) {
      setFulfilling(fulfilling.filter((f) => f.id !== item.id));
      notify(`You cancelled fulfilling “${item.name}”.`);
    } else {
      setFulfilling([...fulfilling, item]);
      notify(`You are now fulfilling “${item.name}”.`);
    }
  };

  // Messages: start a chat from Peers, send a message, get an automatic reply
  const startChat = (peer) => {
    setChats((prev) => (prev[peer.id] ? prev : { ...prev, [peer.id]: [] }));
    setActiveChat(peer.id);
    setPage("Messages");
  };

  const sendMessage = (peer, text) => {
    const addMessage = (from, body) =>
      setChats((prev) => ({
        ...prev,
        [peer.id]: [...(prev[peer.id] || []), { id: Date.now() + Math.random(), from, text: body }],
      }));

    addMessage("me", text);
    setTimeout(() => {
      addMessage("them", autoReplies[Math.floor(Math.random() * autoReplies.length)]);
      notify(`${peer.name} replied to your message.`);
    }, 1200);
  };

  // Everything the pages might need
  const shared = {
    onNavigate: setPage,
    theme, setTheme, profile, setProfile, notify,
    requests, offers, borrowing, fulfilling,
    addRequest, cancelRequest, addOffer, cancelOffer, toggleBorrow, toggleFulfill,
    chats, activeChat, setActiveChat, startChat, sendMessage,
    notifications,
    onDeleteAccount: () => setDeleted(true),
  };

  // After "Yes, delete my account" the whole app is replaced by this message
  if (deleted) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="card max-w-md p-6 text-center">
          <i className="bi bi-person-x-fill text-5xl text-muted"></i>
          <h4 className="my-2 text-2xl font-bold">Account deleted</h4>
          <p className="mb-4 text-sm text-muted">
            Your account, listings and chats have been removed.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-full bg-mint px-4 py-1.5 text-sm font-semibold text-mint-ink hover:bg-mint-hover"
          >
            Start over
          </button>
        </div>
      </div>
    );
  }

  // Logged out: show the login screen instead of the app
  if (!loggedIn) {
    return (
      <LoginPage
        onLogin={() => {
          setLoggedIn(true);
          setPage("Dashboard");
          notify("You logged in.");
        }}
      />
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar
        links={links}
        active={page}
        onSelect={setPage}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onLogout={() => {
          setLoggedIn(false);
          setMenuOpen(false);
        }}
      />

      <div className="min-w-0 flex-1">
        <TopBar
          onMenuClick={() => setMenuOpen(true)}
          notifications={notifications}
          onClear={() => setNotifications([])}
        />
        <main className="p-6">
          {/* .map() renders every page, but only the current one is visible.
              Hidden pages keep their state */}
          {Object.entries(pages).map(([name, Page]) => (
            <div key={name} hidden={page !== name}>
              <Page {...shared} />
            </div>
          ))}
        </main>
      </div>

      {/* Toast: pops up for 3 seconds on every notification */}
      {toast && (
        <div className="card fixed bottom-4 right-4 z-50 max-w-xs px-4 py-3 text-sm shadow-lg">
          <i className="bi bi-bell-fill mr-2 text-mint"></i>
          {toast.text}
        </div>
      )}
    </div>
  );
}

export default App;
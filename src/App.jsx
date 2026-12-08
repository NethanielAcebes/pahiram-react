import { useState, useEffect } from "react";
import { useLocalStorage } from "./useLocalStorage";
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
import { fullName, chatKey, samplePeers, sampleOffers, sampleRequests, autoReplies } from "./data";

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
  // SAVED in the browser: still here after a refresh
  const [users, setUsers] = useLocalStorage("pahiram-users", samplePeers);
  const [currentEmail, setCurrentEmail] = useLocalStorage("pahiram-current", null);
  const [allOffers, setAllOffers] = useLocalStorage("pahiram-offers", sampleOffers);
  const [allRequests, setAllRequests] = useLocalStorage("pahiram-requests", sampleRequests);
  const [deals, setDeals] = useLocalStorage("pahiram-deals", []);
  const [allNotifications, setAllNotifications] = useLocalStorage("pahiram-notifications", []);
  const [chats, setChats] = useLocalStorage("pahiram-chats", {});
  const [theme, setTheme] = useLocalStorage("pahiram-theme", "Dark");

  // NOT saved: only matters while the page is open
  const [page, setPage] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [activeChat, setActiveChat] = useState(null);
  const [deleted, setDeleted] = useState(false);

  // useEffect: whenever the theme changes, put it on the <html> tag (the CSS reads it)
  useEffect(() => {
    document.documentElement.dataset.theme = theme.toLowerCase();
  }, [theme]);

  // Who is logged in, and the lists filtered for them
  const profile = users.find((u) => u.email === currentEmail);
  const email = profile ? profile.email : null;

  const offers = allOffers.filter((o) => o.owner === email); // my offers
  const requests = allRequests.filter((r) => r.owner === email); // my requests
  const availableItems = allOffers.filter((o) => o.owner !== email); // offered by others
  const communityRequests = allRequests.filter((r) => r.owner !== email); // requested by others
  const borrowing = deals.filter((d) => d.user === email && d.type === "borrow").map((d) => d.item);
  const fulfilling = deals.filter((d) => d.user === email && d.type === "fulfill").map((d) => d.item);
  const notifications = allNotifications.filter((n) => n.user === email);
  const peers = users.filter((u) => u.email !== email); // everyone else is a peer

  // Name of the owner of an item (looked up, so it updates if they change their profile)
  const nameOf = (ownerEmail) => {
    const user = users.find((u) => u.email === ownerEmail);
    return user ? fullName(user) : "Unknown member";
  };

  // Adds a notification for someone (default: me). A toast pops up if it's for me
  const notify = (text, to = email) => {
    const id = Date.now() + Math.random();
    setAllNotifications((prev) => [{ id, user: to, text }, ...prev]);
    if (to === email) {
      setToast({ id, text });
      setTimeout(() => setToast((cur) => (cur && cur.id === id ? null : cur)), 3000);
    }
  };

  const clearNotifications = () =>
    setAllNotifications(allNotifications.filter((n) => n.user !== email));

  // Update my profile (everything that shows my name reads it from users)
  const setProfile = (updated) =>
    setUsers(users.map((u) => (u.email === email ? { ...u, ...updated } : u)));

  // Login: returns "" if it worked, or an error message
  const login = (firstName, lastName, loginEmail) => {
    const clean = loginEmail.trim().toLowerCase();

    // Existing account: just log in
    if (users.some((u) => u.email === clean)) {
      setCurrentEmail(clean);
      setPage("Dashboard");
      return "";
    }

    // New email: both names are required
    if (!firstName.trim() || !lastName.trim()) {
      return "New email: enter your first and last name to create your account.";
    }
    const newUser = {
      email: clean,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      major: "Information Technology",
      bio: "",
      avatar: null,
      joined: new Date().toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" }),
    };
    setUsers([...users, newUser]);
    setCurrentEmail(clean);
    setPage("Dashboard");
    notify(`Welcome to Pahiram, ${newUser.firstName}!`, clean);
    return "";
  };

    // Existing account: just log in
    if (users.some((u) => u.email === clean)) {
      setCurrentEmail(clean);
      setPage("Dashboard");
      return "";
    }

    // New email: create the account (this is how people get added to Peers)
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length < 2) {
      return "New email: enter your first and last name to create your account.";
    }
    const newUser = {
      email: clean,
      firstName: parts[0],
      lastName: parts.slice(1).join(" "),
      major: "Information Technology",
      bio: "",
      avatar: null,
      joined: new Date().toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" }),
    };
    setUsers([...users, newUser]);
    setCurrentEmail(clean);
    setPage("Dashboard");
    notify(`Welcome to Pahiram, ${newUser.firstName}!`, clean);
    return "";
  };

  const logout = () => {
    setCurrentEmail(null);
    setMenuOpen(false);
    setActiveChat(null);
  };

  // Removes the account and everything that belongs to it
  const deleteAccount = () => {
    setAllOffers(allOffers.filter((o) => o.owner !== email));
    setAllRequests(allRequests.filter((r) => r.owner !== email));
    setDeals(deals.filter((d) => d.user !== email));
    setAllNotifications(allNotifications.filter((n) => n.user !== email));
    setChats(
      Object.fromEntries(Object.entries(chats).filter(([key]) => !key.split("|").includes(email)))
    );
    setUsers(users.filter((u) => u.email !== email));
    setCurrentEmail(null);
    setActiveChat(null);
    setDeleted(true);
  };

  const addRequest = (data) => {
    setAllRequests([...allRequests, { id: Date.now(), owner: email, ...data }]);
    notify(`You posted a request for “${data.name}”.`);
  };
  const cancelRequest = (item) => {
    setAllRequests(allRequests.filter((r) => r.id !== item.id));
    notify(`You cancelled your request for “${item.name}”.`);
  };

  const addOffer = (data) => {
    setAllOffers([...allOffers, { id: Date.now(), owner: email, ...data }]);
    notify(`You offered “${data.name}”.`);
  };
  const cancelOffer = (item) => {
    setAllOffers(allOffers.filter((o) => o.id !== item.id));
    notify(`You cancelled your offer for “${item.name}”.`);
  };

  // Borrow an item someone offered (the owner gets a notification too)
  const toggleBorrow = (item) => {
    const id = `borrow-${item.id}-${email}`;
    if (deals.some((d) => d.id === id)) {
      setDeals(deals.filter((d) => d.id !== id));
      notify(`You cancelled your request to borrow “${item.name}”.`);
      notify(`${profile.firstName} cancelled borrowing your “${item.name}”.`, item.owner);
    } else {
      setDeals([...deals, { id, type: "borrow", user: email, item }]);
      notify(`You requested to borrow “${item.name}”.`);
      notify(`${profile.firstName} wants to borrow your “${item.name}”.`, item.owner);
    }
  };

  // Fulfill a request someone posted (the requester gets a notification too)
  const toggleFulfill = (item) => {
    const id = `fulfill-${item.id}-${email}`;
    if (deals.some((d) => d.id === id)) {
      setDeals(deals.filter((d) => d.id !== id));
      notify(`You cancelled fulfilling “${item.name}”.`);
      notify(`${profile.firstName} cancelled fulfilling your request for “${item.name}”.`, item.owner);
    } else {
      setDeals([...deals, { id, type: "fulfill", user: email, item }]);
      notify(`You are now fulfilling “${item.name}”.`);
      notify(`${profile.firstName} is fulfilling your request for “${item.name}”.`, item.owner);
    }
  };

  // Messages between two real accounts
  const startChat = (peer) => {
    const key = chatKey(email, peer.email);
    setChats((prev) => (prev[key] ? prev : { ...prev, [key]: [] }));
    setActiveChat(peer.email);
    setPage("Messages");
  };

  const sendMessage = (peer, text) => {
    const key = chatKey(email, peer.email);
    const add = (from, body) =>
      setChats((prev) => ({
        ...prev,
        [key]: [...(prev[key] || []), { id: Date.now() + Math.random(), from, text: body }],
      }));

    add(email, text);

    // Sample peers reply by themselves after a short pause
    if (peer.sample) {
      setTimeout(() => {
        add(peer.email, autoReplies[Math.floor(Math.random() * autoReplies.length)]);
        notify(`${peer.firstName} replied to your message.`);
      }, 1200);
    } else {
      notify(`${profile.firstName} sent you a message.`, peer.email);
    }
  };

  // Everything the pages might need
  const shared = {
    onNavigate: setPage,
    theme, setTheme, profile, setProfile, notify, nameOf, email, peers,
    offers, requests, availableItems, communityRequests, borrowing, fulfilling, notifications,
    addRequest, cancelRequest, addOffer, cancelOffer, toggleBorrow, toggleFulfill,
    chats, activeChat, setActiveChat, startChat, sendMessage,
    onDeleteAccount: deleteAccount,
  };

  // After deleting an account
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
            onClick={() => setDeleted(false)}
            className="rounded-full bg-mint px-4 py-1.5 text-sm font-semibold text-mint-ink hover:bg-mint-hover"
          >
            Back to login
          </button>
        </div>
      </div>
    );
  }

  // Nobody logged in: show the login screen instead of the app
  if (!profile) {
    return <LoginPage onLogin={login} />;
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar
        links={links}
        active={page}
        onSelect={setPage}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onLogout={logout}
      />

      <div className="min-w-0 flex-1">
        <TopBar
          onMenuClick={() => setMenuOpen(true)}
          notifications={notifications}
          onClear={clearNotifications}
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

export default App;
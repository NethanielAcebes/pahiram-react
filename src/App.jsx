import { useState, useEffect } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { fullName, chatKey, samplePeers, sampleOffers, sampleRequests } from "./data";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import LoginPage from "./components/LoginPage";
import ConfirmModal from "./components/ConfirmModal";
import DashboardPage from "./components/DashboardPage";
import PendingPage from "./components/PendingPage";
import LendPage from "./components/LendPage";
import BorrowPage from "./components/BorrowPage";
import PeersPage from "./components/PeersPage";
import MessagesPage from "./components/MessagesPage";
import ProfilePage from "./components/ProfilePage";
import SettingsPage from "./components/SettingsPage";

// These are the menu links. The Sidebar draws one button for each of them.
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

// This connects each menu name to its page.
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

// This gives today's date as text, like "8 Dec 2026".
const today = () =>
  new Date().toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });

// App is the main file. It keeps all the data the pages share
// and sends it down to them as props. This is called "lifting state up".
function App() {
  // These are saved in the browser, so they are still here after a refresh.
  // The "v2" in the names just means a fresh start.
  const [users, setUsers] = useLocalStorage("pahiram-v2-users", samplePeers);
  const [currentEmail, setCurrentEmail] = useLocalStorage("pahiram-v2-current", null);
  const [allOffers, setAllOffers] = useLocalStorage("pahiram-v2-offers", sampleOffers);
  const [allRequests, setAllRequests] = useLocalStorage("pahiram-v2-requests", sampleRequests);
  const [deals, setDeals] = useLocalStorage("pahiram-v2-deals", []); // items people borrowed or fulfilled
  const [allNotifs, setAllNotifs] = useLocalStorage("pahiram-v2-notifs", []);
  const [chats, setChats] = useLocalStorage("pahiram-v2-chats", {});
  const [theme, setTheme] = useLocalStorage("pahiram-v2-theme", "Dark");

  // These are only used while the page is open, so they are not saved.
  const [page, setPage] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [activeChat, setActiveChat] = useState(null);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [deleted, setDeleted] = useState(false);

  // This changes the theme whenever you pick a new one in Settings.
  useEffect(() => {
    document.documentElement.dataset.theme = theme.toLowerCase();
  }, [theme]);

  // This finds the person who is logged in.
  const profile = users.find((u) => u.email === currentEmail);
  const email = profile ? profile.email : null;

  // These lists are filtered for the logged-in person.
  const offers = allOffers.filter((o) => o.owner === email); // items I offered
  const requests = allRequests.filter((r) => r.owner === email); // requests I posted
  const availableItems = allOffers.filter((o) => o.owner !== email); // items offered by others
  const communityRequests = allRequests.filter((r) => r.owner !== email); // requests posted by others
  // "Active" means not returned yet.
  const borrowing = deals.filter((d) => d.user === email && d.type === "borrow" && !d.returned).map((d) => d.item);
  const fulfilling = deals.filter((d) => d.user === email && d.type === "fulfill" && !d.returned).map((d) => d.item);
  const notifications = allNotifs.filter((n) => n.user === email);
  const peers = users.filter((u) => u.email !== email); // everyone except me

  // This finds the name of an item's owner.
  const nameOf = (ownerEmail) => {
    const user = users.find((u) => u.email === ownerEmail);
    return user ? fullName(user) : "Unknown member";
  };

  // Trust score: each completed transaction adds 20 points, up to 100.
  // It counts the ones I finished, and the ones other people finished with me.
  const doneDeals = deals.filter((d) => d.returned);
  const myDone = doneDeals.filter((d) => d.user === email);
  const doneWithMe = doneDeals.filter((d) => d.item.owner === email);
  const trustScore = Math.min(100, (myDone.length + doneWithMe.length) * 20);
  const borrowedCount = myDone.filter((d) => d.type === "borrow").length;
  const fulfilledCount = myDone.filter((d) => d.type === "fulfill").length;

  // This builds the Transaction History list for the Profile page, newest first.
  const history = doneDeals
    .filter((d) => d.user === email || d.item.owner === email)
    .map((d) => {
      const iDidIt = d.user === email;
      let text;
      if (d.type === "borrow") {
        text = iDidIt
          ? `You returned “${d.item.name}” to ${nameOf(d.item.owner)}.`
          : `${nameOf(d.user)} returned your “${d.item.name}”.`;
      } else {
        text = iDidIt
          ? `You fulfilled ${nameOf(d.item.owner)}'s request for “${d.item.name}”.`
          : `${nameOf(d.user)} fulfilled your request for “${d.item.name}”.`;
      }
      return { id: d.id, text, date: d.doneDate };
    })
    .reverse();

  // This adds a notification. If it's for me, a small pop-up message also shows for 3 seconds.
  // New notifications start as unread (read: false).
  const notify = (text, to = email) => {
    const id = Date.now() + Math.random();
    setAllNotifs((prev) => [{ id, user: to, text, read: false }, ...prev]);
    if (to === email) {
      setToast({ id, text });
      setTimeout(() => setToast((now) => (now && now.id === id ? null : now)), 3000);
    }
  };

  // This marks all my notifications as seen, so the red number goes away.
  const markNotifsRead = () =>
    setAllNotifs((prev) => prev.map((n) => (n.user === email ? { ...n, read: true } : n)));

  // This saves changes to my profile.
  const setProfile = (changes) =>
    setUsers(users.map((u) => (u.email === email ? { ...u, ...changes } : u)));

  // Login: this gives back an empty text if it worked, or an error message if it didn't.
  const login = (firstName, lastName, loginEmail) => {
    const clean = loginEmail.trim().toLowerCase();

    // If the email already has an account, just log in.
    if (users.some((u) => u.email === clean)) {
      setCurrentEmail(clean);
      setPage("Dashboard");
      return "";
    }
    // A new email needs a first and last name to make an account.
    if (!firstName.trim() || !lastName.trim()) {
      return "New email: enter your first and last name to create your account.";
    }

    // This makes the new account. This is how new people get added to Peers.
    const newUser = {
      email: clean,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      major: "Information Technology",
      bio: "",
      avatar: null,
      joined: today(),
    };
    setUsers([...users, newUser]);
    setCurrentEmail(clean);
    setPage("Dashboard");
    notify(`Welcome to Pahiram, ${newUser.firstName}!`, clean);
    return "";
  };

  // Logout: goes back to the login page. The data stays saved.
  const logout = () => {
    setConfirmLogout(false);
    setCurrentEmail(null);
    setMenuOpen(false);
    setActiveChat(null);
  };

  // Delete account: removes the account and everything that belongs to it.
  const deleteAccount = () => {
    setAllOffers(allOffers.filter((o) => o.owner !== email));
    setAllRequests(allRequests.filter((r) => r.owner !== email));
    setDeals(deals.filter((d) => d.user !== email));
    setAllNotifs(allNotifs.filter((n) => n.user !== email));
    setChats(Object.fromEntries(Object.entries(chats).filter(([key]) => !key.split("|").includes(email))));
    setUsers(users.filter((u) => u.email !== email));
    setCurrentEmail(null);
    setActiveChat(null);
    setDeleted(true);
  };

  // These four functions add or cancel my requests and offers. Each one sends a notification.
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

  // Borrowing an item: the first click borrows it and the second click cancels it.
  // The owner of the item gets a notification too.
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

  // Fulfilling a request works the same way.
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

  // This confirms that an item was returned (or a request was completed).
  // The deal is marked as done, so it moves to the history and raises the trust score.
  const completeDeal = (type, item) => {
    const id = `${type}-${item.id}-${email}`;
    setDeals(
      deals.map((d) =>
        d.id === id ? { ...d, id: `${id}-done-${Date.now()}`, returned: true, doneDate: today() } : d
      )
    );
    notify(`You confirmed “${item.name}” as done. Your trust score went up!`);
    notify(
      `${profile.firstName} ${type === "borrow" ? "returned your" : "fulfilled your request for"} “${item.name}”. Your trust score went up!`,
      item.owner
    );
  };

  // This opens a chat with someone. If the chat is new, it creates it first.
  const startChat = (peer) => {
    const key = chatKey(email, peer.email);
    setChats((prev) => (prev[key] ? prev : { ...prev, [key]: [] }));
    setActiveChat(peer.email);
    setPage("Messages");
  };

  // This opens a chat with the owner of an item. The Message button on the cards uses it.
  const messageOwner = (ownerEmail) => {
    const owner = users.find((u) => u.email === ownerEmail);
    if (owner) startChat(owner);
  };

  // This sends a message and notifies the other person.
  const sendMessage = (peer, text) => {
    const key = chatKey(email, peer.email);
    setChats((prev) => ({
      ...prev,
      [key]: [...(prev[key] || []), { id: Date.now(), from: email, text }],
    }));
    notify(`${profile.firstName} sent you a message.`, peer.email);
  };

  // This deletes a whole chat with one person.
  const deleteChat = (peer) => {
    const key = chatKey(email, peer.email);
    setChats(Object.fromEntries(Object.entries(chats).filter(([k]) => k !== key)));
    setActiveChat(null);
    notify(`You deleted your chat with ${fullName(peer)}.`);
  };

  // This is everything the pages can use. It gets sent down to them as props.
  const shared = {
    onNavigate: setPage,
    theme, setTheme, profile, setProfile, notify, nameOf, email, peers,
    offers, requests, availableItems, communityRequests, borrowing, fulfilling, notifications,
    addRequest, cancelRequest, addOffer, cancelOffer, toggleBorrow, toggleFulfill, completeDeal,
    trustScore, history, borrowedCount, fulfilledCount,
    chats, activeChat, setActiveChat, startChat, messageOwner, sendMessage, deleteChat,
    onDeleteAccount: deleteAccount,
  };

  // After an account is deleted, this message shows instead of the app.
  if (deleted) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="card max-w-md p-6 text-center">
          <i className="bi bi-person-x-fill text-5xl text-muted"></i>
          <h4 className="my-2 text-2xl font-bold">Account deleted</h4>
          <p className="mb-4 text-sm text-muted">Your account, listings and chats have been removed.</p>
          <button onClick={() => setDeleted(false)} className="rounded-full bg-mint px-4 py-1.5 text-sm font-semibold text-mint-ink hover:bg-mint-hover">
            Back to login
          </button>
        </div>
      </div>
    );
  }

  // If nobody is logged in, the login page shows instead of the app.
  if (!profile) return <LoginPage onLogin={login} />;

  return (
    <div className="flex min-h-screen">
      {/* This is the menu on the left. The Logout button asks "Are you sure?" first. */}
      <Sidebar
        links={links}
        active={page}
        onSelect={setPage}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onLogout={() => setConfirmLogout(true)}
      />

      <div className="min-w-0 flex-1">
        {/* This is the top bar with the notification bell. */}
        <TopBar
          onMenuClick={() => setMenuOpen(true)}
          notifications={notifications}
          onClear={() => setAllNotifs(allNotifs.filter((n) => n.user !== email))}
          onMarkRead={markNotifsRead}
        />
        <main className="p-6">
          {/* This draws every page, but only shows the current one.
              That way, each page keeps its data when you switch between them. */}
          {Object.entries(pages).map(([name, Page]) => (
            <div key={name} hidden={page !== name}>
              <Page {...shared} />
            </div>
          ))}
        </main>
      </div>

      {/* This is the "Are you sure?" pop-up for logging out. */}
      <ConfirmModal
        open={confirmLogout}
        title="Log out?"
        text="You can log back in anytime. Your data stays saved."
        confirmLabel="Yes, log out"
        cancelLabel="Stay logged in"
        onConfirm={logout}
        onCancel={() => setConfirmLogout(false)}
      />

      {/* This small message pops up for 3 seconds whenever something happens. */}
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
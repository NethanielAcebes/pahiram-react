import { useState, useRef, useEffect } from "react";
import { fullName, initials, chatKey } from "../data";
import ConfirmModal from "./ConfirmModal";

// This is the Messages page. The left side lists my chats and the right side shows the open chat.
// Messages are saved, so they are still here after a refresh.
function MessagesPage({ onNavigate, email, peers, chats, activeChat, setActiveChat, sendMessage, deleteChat }) {
  // This remembers the message being typed, and if the delete pop-up is open.
  const [text, setText] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const listRef = useRef(null);

  // These find the people I have a chat with, and the chat that is open right now.
  const keyFor = (peer) => chatKey(email, peer.email);
  const conversations = peers.filter((p) => chats[keyFor(p)]);
  const activePeer = peers.find((p) => p.email === activeChat);
  const messages = activePeer ? chats[keyFor(activePeer)] || [] : [];

  // Whenever a new message is added, this scrolls down to it.
  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages.length, activeChat]);

  // This runs when I press Send. Empty messages are not allowed.
  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage(activePeer, text.trim());
    setText("");
  };

  // This runs after I confirm that I want to delete the chat.
  const handleDelete = () => {
    deleteChat(activePeer);
    setConfirmDelete(false);
  };

  return (
    <div>
      <h4 className="mb-3 text-2xl font-bold">Messages</h4>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Left box: the list of my chats. */}
        <div className="card flex h-[calc(100vh-11rem)] min-h-80 flex-col overflow-hidden lg:col-span-3">
          <div className="border-b border-cardline px-4 py-3 font-bold">Conversations</div>

          {conversations.length === 0 ? (
            <p className="p-4 text-center text-sm text-muted">
              No conversations yet. Visit{" "}
              <button onClick={() => onNavigate("Peers")} className="text-mint">Peers</button>{" "}
              or message someone from an item.
            </p>
          ) : (
            <ul className="overflow-y-auto">
              {conversations.map((p) => {
                const list = chats[keyFor(p)];
                return (
                  <li key={p.email}>
                    <button
                      onClick={() => setActiveChat(p.email)}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-tertiary ${activeChat === p.email ? "bg-tertiary" : ""}`}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint text-sm font-bold text-mint-ink">
                        {initials(fullName(p))}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold">{fullName(p)}</div>
                        <div className="truncate text-xs text-muted">
                          {list.length > 0 ? list[list.length - 1].text : "No messages yet"}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Right box: the chat that is open. */}
        <div className="card flex h-[calc(100vh-11rem)] min-h-80 flex-col overflow-hidden lg:col-span-9">
          {!activePeer ? (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <i className="bi bi-chat-dots-fill text-5xl text-muted"></i>
              <h6 className="mb-1 mt-2 font-bold">No conversation selected</h6>
              <p className="text-sm text-muted">Pick a conversation from the list or message a peer from the Peers tab.</p>
            </div>
          ) : (
            <>
              {/* The chat header has the person's name and a button to delete the chat. */}
              <div className="flex items-center justify-between border-b border-cardline px-4 py-3">
                <div>
                  <div className="font-bold">{fullName(activePeer)}</div>
                  <div className="text-xs text-muted">{activePeer.major}</div>
                </div>
                <button onClick={() => setConfirmDelete(true)} className="text-sm text-red-400 hover:underline">
                  <i className="bi bi-trash-fill mr-1"></i>Delete chat
                </button>
              </div>

              {/* My messages are green and on the right. Their messages are gray and on the left. */}
              <div ref={listRef} className="flex flex-1 flex-col gap-2 overflow-y-auto p-4">
                {messages.length === 0 && <p className="m-auto text-sm text-muted">Say hi to {activePeer.firstName}!</p>}
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm ${m.from === email ? "ml-auto bg-mint text-mint-ink" : "bg-tertiary"}`}
                  >
                    {m.text}
                  </div>
                ))}
              </div>

              {/* This is the box where I type a message. */}
              <form onSubmit={handleSend} className="flex gap-2 border-t border-cardline p-3">
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Type a message..."
                  className="w-full rounded-full border border-line bg-page px-4 py-1.5 text-sm outline-none focus:border-mint"
                />
                <button type="submit" className="rounded-full bg-mint px-4 py-1.5 text-sm font-semibold text-mint-ink hover:bg-mint-hover">Send</button>
              </form>

              {/* This is the "Are you sure?" pop-up for deleting the chat. */}
              <ConfirmModal
                open={confirmDelete}
                title="Delete this chat?"
                text={`This removes your conversation with ${fullName(activePeer)}.`}
                confirmLabel="Yes, delete"
                cancelLabel="Keep it"
                onConfirm={handleDelete}
                onCancel={() => setConfirmDelete(false)}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default MessagesPage;
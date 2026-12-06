function MessagesPage({ onNavigate }) {
  return (
    <div>
      <h4 className="mb-3 text-2xl font-bold">Messages</h4>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Left box: list of conversations */}
        <div className="card flex h-[calc(100vh-11rem)] min-h-80 flex-col overflow-hidden lg:col-span-3">
          <div className="border-b border-cardline px-4 py-3 font-bold">Conversations</div>
          <p className="p-4 text-center text-sm text-muted">
            No conversations yet. Visit{" "}
            <button onClick={() => onNavigate("Peers")} className="text-mint">Peers</button>{" "}
            to message someone, or confirm a transaction.
          </p>
        </div>

        {/* Right box: chat area */}
        <div className="card flex h-[calc(100vh-11rem)] min-h-80 flex-col items-center justify-center text-center lg:col-span-9">
          <i className="bi bi-chat-dots-fill text-5xl text-muted"></i>
          <h6 className="mb-1 mt-2 font-bold">No conversation selected</h6>
          <p className="text-sm text-muted">
            Pick a conversation from the list or message a peer from the Peers tab.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MessagesPage;
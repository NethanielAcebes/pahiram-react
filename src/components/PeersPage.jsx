import { useState } from "react";
import PageHeader from "./PageHeader";
import FilterBar from "./FilterBar";
import SectionTitle from "./SectionTitle";
import EmptyState from "./EmptyState";
import CardGrid from "./CardGrid";
import { peers, initials } from "../data";

function PeersPage({ startChat, chats }) {
  const [search, setSearch] = useState("");

  // Search by name, email or major
  const filtered = peers.filter((p) =>
    `${p.name} ${p.email} ${p.major}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader
        title="Peers"
        subtitle="Discover and message other members of the Pahiram community."
      />
      <FilterBar search={search} setSearch={setSearch} placeholder="Search by name, email, or major..." />

      <SectionTitle title="Community Members" count={filtered.length} />
      {filtered.length === 0 ? (
        <EmptyState icon="bi-people-fill" title="No peers found" text="Try a different name, email, or major." />
      ) : (
        <CardGrid>
          {filtered.map((p) => (
            <div key={p.id} className="card flex flex-col items-center p-4 text-center">
              <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-mint text-lg font-bold text-mint-ink">
                {initials(p.name)}
              </div>
              <h6 className="font-bold">{p.name}</h6>
              <p className="mb-1 text-xs text-muted">{p.major}</p>
              <p className="mb-3 w-full truncate text-xs text-muted">{p.email}</p>
              <button
                onClick={() => startChat(p)}
                className="mt-auto rounded-full bg-mint px-4 py-1 text-sm font-semibold text-mint-ink hover:bg-mint-hover"
              >
                <i className="bi bi-chat-dots-fill mr-1"></i>
                {chats[p.id] ? "Open Chat" : "Message"}
              </button>
            </div>
          ))}
        </CardGrid>
      )}
    </div>
  );
}

export default PeersPage;
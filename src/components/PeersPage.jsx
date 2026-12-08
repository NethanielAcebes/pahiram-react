import { useState } from "react";
import PageHeader from "./PageHeader";
import FilterBar from "./FilterBar";
import SectionTitle from "./SectionTitle";
import EmptyState from "./EmptyState";
import CardGrid from "./CardGrid";
import { fullName, initials, chatKey } from "../data";

// This page shows everyone else in the community:
// the sample members, plus anyone who made an account in this browser.
function PeersPage({ peers, email, chats, startChat }) {
  // This remembers what is typed in the search bar.
  const [search, setSearch] = useState("");

  // This keeps only the people whose name, email, or major matches the search.
  const filtered = peers.filter((p) =>
    `${fullName(p)} ${p.email} ${p.major}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Peers" subtitle="Discover and message other members of the Pahiram community." />
      <FilterBar search={search} setSearch={setSearch} placeholder="Search by name, email, or major..." />

      <SectionTitle title="Community Members" count={filtered.length} />
      {filtered.length === 0 ? (
        <EmptyState icon="bi-people-fill" title="No peers found" text="Try a different name, email, or major." />
      ) : (
        <CardGrid>
          {/* This draws one card for each person. It shows their photo, or their initials if they have none. */}
          {filtered.map((p) => (
            <div key={p.email} className="card flex flex-col items-center p-4 text-center">
              {p.avatar ? (
                <img src={p.avatar} alt={fullName(p)} className="mb-2 h-14 w-14 rounded-full object-cover" />
              ) : (
                <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-mint text-lg font-bold text-mint-ink">
                  {initials(fullName(p))}
                </div>
              )}
              <h6 className="font-bold">{fullName(p)}</h6>
              <p className="mb-1 text-xs text-muted">{p.major}</p>
              <p className="mb-3 w-full truncate text-xs text-muted">{p.email}</p>
              {/* This button opens a chat with that person. */}
              <button onClick={() => startChat(p)} className="mt-auto rounded-full bg-mint px-4 py-1 text-sm font-semibold text-mint-ink hover:bg-mint-hover">
                <i className="bi bi-chat-dots-fill mr-1"></i>
                {chats[chatKey(email, p.email)] ? "Open Chat" : "Message"}
              </button>
            </div>
          ))}
        </CardGrid>
      )}
    </div>
  );
}

export default PeersPage;
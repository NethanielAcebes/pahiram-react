import { useState } from "react";
import PageHeader from "./PageHeader";
import FilterBar from "./FilterBar";
import SectionTitle from "./SectionTitle";
import EmptyState from "./EmptyState";

function PeersPage() {
  const [search, setSearch] = useState("");
  const peers = []; // no community members yet

  const filtered = peers.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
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
        <EmptyState icon="bi-people-fill" title="No peers yet" text="You're the first one here! Invite friends to join Pahiram." />
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.id} className="card p-4">{p.name}</div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PeersPage;
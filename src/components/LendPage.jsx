import { useState } from "react";
import PageHeader from "./PageHeader";
import FilterBar from "./FilterBar";
import SectionTitle from "./SectionTitle";
import EmptyState from "./EmptyState";
import CardGrid from "./CardGrid";
import ItemCard from "./ItemCard";
import RequestModal from "./RequestModal";
import { categories } from "../data";

// This is the Lend page. The top shows the items I offered,
// and the bottom shows the requests from other members.
// It works like the Borrow page, just in the other direction.
function LendPage({ offers, communityRequests, nameOf, messageOwner, fulfilling, addOffer, cancelOffer, toggleFulfill }) {
  // These remember the search text, the selected tab, and if the pop-up form is open.
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);

  // This keeps only the requests that match the search and the selected tab.
  const filtered = communityRequests.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <PageHeader
        title="Lend to peers"
        subtitle="Track your offers and fulfill community requests."
        actionLabel="Offer an Item"
        onAction={() => setShowModal(true)}
      />

      <FilterBar search={search} setSearch={setSearch} category={category} setCategory={setCategory} categories={categories} />

      {/* My Offered Items: shows a message if it's empty, otherwise one card for each offer. */}
      <SectionTitle title="My Offered Items" count={offers.length} />
      {offers.length === 0 ? (
        <EmptyState icon="bi-inbox-fill" title="No items offered yet" text="Get started by clicking the button below." buttonLabel="Offer an Item" onButtonClick={() => setShowModal(true)} />
      ) : (
        <CardGrid>
          {offers.map((o) => (
            <ItemCard key={o.id} {...o} badge="Offered" removeLabel="Cancel Offer" onRemove={() => cancelOffer(o)} />
          ))}
        </CardGrid>
      )}

      {/* Community requests: .map() draws one card for each request. */}
      <SectionTitle title="Community Requests to Fulfill" count={filtered.length} />
      {communityRequests.length === 0 ? (
        <EmptyState icon="bi-inbox-fill" title="No requests yet" text="Requests posted by other members will show up here." />
      ) : (
        <>
          <CardGrid>
            {filtered.map((req) => (
              <ItemCard
                key={req.id} {...req}
                badge={`Requested by ${nameOf(req.owner)}`}
                actionLabel="Fulfill Request →" cancelLabel="Cancel Fulfilling"
                active={fulfilling.some((f) => f.id === req.id)}
                onAction={() => toggleFulfill(req)}
                ownerName={nameOf(req.owner)} onMessage={() => messageOwner(req.owner)}
              />
            ))}
          </CardGrid>
          {filtered.length === 0 && <p className="text-sm text-muted">No requests found.</p>}
        </>
      )}

      {/* This pop-up has the form for offering an item. */}
      <RequestModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={addOffer}
        categories={categories}
        title="Offer an Item"
        submitLabel="Offer Item"
      />
    </div>
  );
}

export default LendPage;
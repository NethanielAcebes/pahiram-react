import { useState } from "react";
import PageHeader from "./PageHeader";
import FilterBar from "./FilterBar";
import SectionTitle from "./SectionTitle";
import EmptyState from "./EmptyState";
import CardGrid from "./CardGrid";
import ItemCard from "./ItemCard";
import RequestModal from "./RequestModal";
import { categories, communityRequests } from "../data";

function LendPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [offers, setOffers] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // Called by RequestModal: adds the new offer to the array
  const handleAddOffer = (newOffer) => {
    setOffers([...offers, { id: Date.now(), ...newOffer }]);
  };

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

      <FilterBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        categories={categories}
      />

      <SectionTitle title="My Offered Items" count={offers.length} />
      {offers.length === 0 ? (
        <EmptyState
          icon="bi-inbox-fill"
          title="No items offered yet"
          text="Get started by clicking the button below."
          buttonLabel="Offer an Item"
          onButtonClick={() => setShowModal(true)}
        />
      ) : (
        <CardGrid>
          {offers.map((o) => (
            <ItemCard key={o.id} {...o} badge="Offered" />
          ))}
        </CardGrid>
      )}

      <SectionTitle title="Community Requests to Fulfill" count={filtered.length} />
      <CardGrid>
        {filtered.map((req) => (
          <ItemCard key={req.id} {...req} badge="Requested" actionLabel="Fulfill Request →" doneLabel="Fulfilling ✓ (tap to cancel)" />
        ))}
      </CardGrid>
      {filtered.length === 0 && <p className="text-sm text-muted">No requests found.</p>}

      <RequestModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleAddOffer}
        categories={categories}
        title="Offer an Item"
        submitLabel="Offer Item"
      />
    </div>
  );
}

export default LendPage;
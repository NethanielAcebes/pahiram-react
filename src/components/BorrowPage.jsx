import { useState } from "react";
import PageHeader from "./PageHeader";
import FilterBar from "./FilterBar";
import SectionTitle from "./SectionTitle";
import EmptyState from "./EmptyState";
import CardGrid from "./CardGrid";
import ItemCard from "./ItemCard";
import RequestModal from "./RequestModal";
import { categories, availableItems } from "../data";

function BorrowPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [requests, setRequests] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // Called by RequestModal: adds the new request to the array
  const handleAddRequest = (newRequest) => {
    setRequests([...requests, { id: Date.now(), ...newRequest }]);
  };

  // Filter by category tab and by search text
  const filtered = availableItems.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <PageHeader
        title="Borrow / Request"
        subtitle="Track your requests and browse available items."
        actionLabel="Add a New Request"
        onAction={() => setShowModal(true)}
      />

      <FilterBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        categories={categories}
      />

      <SectionTitle title="My Requests" count={requests.length} />
      {requests.length === 0 ? (
        <EmptyState
          icon="bi-inbox-fill"
          title="No requests posted yet"
          text="Get started by clicking the button below."
          buttonLabel="Post a Request"
          onButtonClick={() => setShowModal(true)}
        />
      ) : (
        <CardGrid columns="wide">
          {requests.map((req) => (
            <ItemCard key={req.id} {...req} badge="Requested" />
          ))}
        </CardGrid>
      )}

      <SectionTitle title="Available Items to Borrow" count={filtered.length} />
      <CardGrid columns="wide">
        {filtered.map((item) => (
          <ItemCard
            key={item.id}
            {...item}
            badge="Offered"
            actionLabel="Request to Borrow →"
            doneLabel="Requested ✓ (tap to cancel)"
          />
        ))}
      </CardGrid>
      {filtered.length === 0 && <p className="text-sm text-muted">No items found.</p>}

      <RequestModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleAddRequest}
        categories={categories}
        title="Add a New Request"
        submitLabel="Post Request"
      />
    </div>
  );
}

export default BorrowPage;
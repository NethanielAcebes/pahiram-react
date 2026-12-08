import { useState } from "react";
import PageHeader from "./PageHeader";
import FilterBar from "./FilterBar";
import SectionTitle from "./SectionTitle";
import EmptyState from "./EmptyState";
import CardGrid from "./CardGrid";
import ItemCard from "./ItemCard";
import RequestModal from "./RequestModal";
import { categories } from "../data";

// Borrow page: my requests on top, items other members offered below.
// availableItems = offered by others. requests = mine. Both come from App as props
function BorrowPage({ availableItems, nameOf, messageOwner, requests, borrowing, addRequest, cancelRequest, toggleBorrow }) {
  // state that only this page needs
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);

  // live search + category tab filter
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

      <FilterBar search={search} setSearch={setSearch} category={category} setCategory={setCategory} categories={categories} />

      <SectionTitle title="My Requests" count={requests.length} />
      {requests.length === 0 ? (
        <EmptyState icon="bi-inbox-fill" title="No requests posted yet" text="Get started by clicking the button below." buttonLabel="Post a Request" onButtonClick={() => setShowModal(true)} />
      ) : (
        <CardGrid>
          {requests.map((req) => (
            <ItemCard key={req.id} {...req} badge="Requested" removeLabel="Cancel Request" onRemove={() => cancelRequest(req)} />
          ))}
        </CardGrid>
      )}

      <SectionTitle title="Available Items to Borrow" count={filtered.length} />
      {availableItems.length === 0 ? (
        <EmptyState icon="bi-inbox-fill" title="No items to borrow yet" text="Items offered by other members will show up here." />
      ) : (
        <>
          {/* .map() draws one ItemCard per item. key must be unique */}
          <CardGrid>
            {filtered.map((item) => (
              <ItemCard
                key={item.id} {...item}
                badge={`Offered by ${nameOf(item.owner)}`}
                actionLabel="Request to Borrow →" cancelLabel="Cancel Request"
                active={borrowing.some((b) => b.id === item.id)}
                onAction={() => toggleBorrow(item)}
                ownerName={nameOf(item.owner)} onMessage={() => messageOwner(item.owner)}
              />
            ))}
          </CardGrid>
          {filtered.length === 0 && <p className="text-sm text-muted">No items found.</p>}
        </>
      )}

      <RequestModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={addRequest}
        categories={categories}
        title="Add a New Request"
        submitLabel="Post Request"
      />
    </div>
  );
}

export default BorrowPage;
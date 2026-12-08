import PageHeader from "./PageHeader";
import SectionTitle from "./SectionTitle";
import EmptyState from "./EmptyState";
import CardGrid from "./CardGrid";
import ItemCard from "./ItemCard";

// This page shows everything I have going on, all in one place.
function PendingPage({
  onNavigate, nameOf, messageOwner,
  offers, requests, borrowing, fulfilling, communityRequests,
  cancelOffer, cancelRequest, toggleBorrow, toggleFulfill, completeDeal,
}) {
  const activeCount = borrowing.length + fulfilling.length;

  return (
    <div>
      <PageHeader title="Pending Items" subtitle="All your active lends, borrows, and community requests in one place." />

      {/* These are the items I offered. */}
      <SectionTitle title="My Offered Items" count={offers.length} />
      {offers.length === 0 ? (
        <EmptyState icon="bi-inbox-fill" title="No offers yet" text="Get started by clicking the button below." buttonLabel="Offer an Item" onButtonClick={() => onNavigate("Lend")} />
      ) : (
        <CardGrid>
          {offers.map((o) => (
            <ItemCard key={o.id} {...o} badge="Offered" removeLabel="Cancel Offer" onRemove={() => cancelOffer(o)} />
          ))}
        </CardGrid>
      )}

      {/* These are the requests I posted. */}
      <SectionTitle title="My Requests" count={requests.length} />
      {requests.length === 0 ? (
        <EmptyState icon="bi-inbox-fill" title="No requests yet" text="Get started by clicking the button below." buttonLabel="Post a Request" onButtonClick={() => onNavigate("Borrow")} />
      ) : (
        <CardGrid>
          {requests.map((r) => (
            <ItemCard key={r.id} {...r} badge="Requested" removeLabel="Cancel Request" onRemove={() => cancelRequest(r)} />
          ))}
        </CardGrid>
      )}

      {/* These are the items I'm borrowing or lending right now.
          Each one can be marked as done, cancelled, or messaged. */}
      <SectionTitle title="Active Transactions" count={activeCount} />
      {activeCount === 0 ? (
        <EmptyState icon="bi-inbox-fill" title="No active transactions" text="Borrow an item or fulfill a request to see it here." />
      ) : (
        <CardGrid>
          {borrowing.map((b) => (
            <ItemCard
              key={`b-${b.id}`} {...b} badge="Borrowing"
              completeLabel="Mark as Returned" onComplete={() => completeDeal("borrow", b)}
              removeLabel="Cancel" onRemove={() => toggleBorrow(b)}
              ownerName={nameOf(b.owner)} onMessage={() => messageOwner(b.owner)}
            />
          ))}
          {fulfilling.map((f) => (
            <ItemCard
              key={`f-${f.id}`} {...f} badge="Lending"
              completeLabel="Mark as Completed" onComplete={() => completeDeal("fulfill", f)}
              removeLabel="Cancel" onRemove={() => toggleFulfill(f)}
              ownerName={nameOf(f.owner)} onMessage={() => messageOwner(f.owner)}
            />
          ))}
        </CardGrid>
      )}

      {/* These are the requests from other members that I can fulfill. */}
      <SectionTitle title="Community Requests to Fulfill" count={communityRequests.length} />
      {communityRequests.length === 0 ? (
        <EmptyState icon="bi-inbox-fill" title="No requests yet" text="Requests posted by other members will show up here." />
      ) : (
        <CardGrid>
          {communityRequests.map((req) => (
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
      )}
    </div>
  );
}

export default PendingPage;
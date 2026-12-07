import PageHeader from "./PageHeader";
import SectionTitle from "./SectionTitle";
import EmptyState from "./EmptyState";
import CardGrid from "./CardGrid";
import ItemCard from "./ItemCard";

function PendingPage({
  onNavigate, nameOf, offers, requests, borrowing, fulfilling, communityRequests,
  cancelOffer, cancelRequest, toggleBorrow, toggleFulfill,
}) {
  return (
    <div>
      <PageHeader
        title="Pending Items"
        subtitle="All your active lends, borrows, and community requests in one place."
      />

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

      <SectionTitle title="Active Transactions" count={borrowing.length + fulfilling.length} />
      {borrowing.length + fulfilling.length === 0 ? (
        <EmptyState icon="bi-inbox-fill" title="No active transactions" text="Borrow an item or fulfill a request to see it here." />
      ) : (
        <CardGrid>
          {borrowing.map((b) => (
            <ItemCard key={`b-${b.id}`} {...b} badge="Borrowing" removeLabel="Cancel" onRemove={() => toggleBorrow(b)} />
          ))}
          {fulfilling.map((f) => (
            <ItemCard key={`f-${f.id}`} {...f} badge="Lending" removeLabel="Cancel" onRemove={() => toggleFulfill(f)} />
          ))}
        </CardGrid>
      )}

      <SectionTitle title="Community Requests to Fulfill" count={communityRequests.length} />
      {communityRequests.length === 0 ? (
        <EmptyState icon="bi-inbox-fill" title="No requests yet" text="Requests posted by other members will show up here." />
      ) : (
        <CardGrid>
          {communityRequests.map((req) => (
            <ItemCard
              key={req.id}
              {...req}
              badge={`Requested by ${nameOf(req.owner)}`}
              actionLabel="Fulfill Request →"
              doneLabel="Fulfilling ✓ (tap to cancel)"
              active={fulfilling.some((f) => f.id === req.id)}
              onAction={() => toggleFulfill(req)}
            />
          ))}
        </CardGrid>
      )}
    </div>
  );
}

export default PendingPage;
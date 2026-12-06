import PageHeader from "./PageHeader";
import SectionTitle from "./SectionTitle";
import EmptyState from "./EmptyState";
import CardGrid from "./CardGrid";
import ItemCard from "./ItemCard";
import { communityRequests } from "../data";

function PendingPage({ onNavigate }) {
  return (
    <div>
      <PageHeader
        title="Pending Items"
        subtitle="All your active lends, borrows, and community requests in one place."
      />

      <SectionTitle title="My Offered Items" count={0} />
      <EmptyState icon="bi-inbox-fill" title="No offers yet" text="Get started by clicking the button below." buttonLabel="Offer an Item" onButtonClick={() => onNavigate("Lend")} />

      <SectionTitle title="My Requests" count={0} />
      <EmptyState icon="bi-inbox-fill" title="No requests yet" text="Get started by clicking the button below." buttonLabel="Post a Request" onButtonClick={() => onNavigate("Borrow")} />

      <SectionTitle title="Active Transactions" count={0} />
      <EmptyState icon="bi-inbox-fill" title="No active transactions" text="Check back later for new items." />

      <SectionTitle title="Community Requests to Fulfill" count={communityRequests.length} />
      <CardGrid>
        {communityRequests.map((req) => (
          <ItemCard key={req.id} {...req} badge="Requested" actionLabel="Fulfill Request →" doneLabel="Fulfilling ✓ (tap to cancel)" />
        ))}
      </CardGrid>
    </div>
  );
}

export default PendingPage;
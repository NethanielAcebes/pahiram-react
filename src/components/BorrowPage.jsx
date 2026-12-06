import { useState } from "react";
import FilterBar from "./FilterBar";
import ItemCard from "./ItemCard";
import EmptyState from "./EmptyState";
import RequestModal from "./RequestModal";

const categories = ["All", "Tech", "Academics", "Utility"];

// Array of objects: the data for the cards (from the Bootstrap Borrow page)
const availableItems = [
  { id: 1, name: "Laptop Lenovo", description: "Help for editing. Lightly used.", category: "Tech", date: "2026-09-26", time: "09:45 - 17:00", location: "Cafeteria" },
  { id: 2, name: "Compact Umbrella", description: "Available for pickup during rain.", category: "Utility", date: "2026-09-06", time: "08:00 - 18:00", location: "Main Library Lobby" },
  { id: 3, name: "HDMI Cable", description: "6ft HDMI cable for presentations.", category: "Tech", date: "2026-09-10", time: "10:00 - 15:00", location: "Engineering Bldg" },
  { id: 4, name: "Scientific Calculator", description: "TI-84 / Casio FX series. Great condition.", category: "Academics", date: "2026-09-06", time: "10:00 - 16:00", location: "Math Building" },
  { id: 5, name: "Basketball", description: "Spalding official size.", category: "Utility", date: "2026-09-06", time: "15:00 - 20:00", location: "Gym Entrance" },
  { id: 6, name: "Tripod Stand", description: "Adjustable tripod for cameras.", category: "Tech", date: "2026-09-08", time: "11:00 - 19:00", location: "Multimedia Lab" },
];

// Small number badge next to the section titles
function Count({ n }) {
  return <span className="ml-1 rounded-full bg-tertiary px-2 py-0.5 text-xs">{n}</span>;
}

function BorrowPage() {
  // State for search, category tab, my requests, and the pop-up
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
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h4 className="mb-1 text-2xl font-bold">Borrow / Request</h4>
          <p className="text-sm text-muted">Track your requests and browse available items.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="rounded-full bg-mint px-4 py-1.5 text-sm font-semibold text-mint-ink hover:bg-mint-hover"
        >
          <i className="bi bi-plus-circle-fill mr-1"></i>Add a New Request
        </button>
      </div>

      <FilterBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        categories={categories}
      />

      <h6 className="mb-2 font-bold">My Requests <Count n={requests.length} /></h6>

      {/* Empty box if there are no requests, otherwise the cards */}
      {requests.length === 0 ? (
        <EmptyState
          icon="bi-inbox-fill"
          title="No requests posted yet"
          text="Get started by clicking the button below."
          buttonLabel="Post a Request"
          onButtonClick={() => setShowModal(true)}
        />
      ) : (
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {requests.map((req) => (
            <ItemCard key={req.id} {...req} badge="Requested" showAction={false} />
          ))}
        </div>
      )}

      <h6 className="mb-2 font-bold">Available Items to Borrow <Count n={filtered.length} /></h6>

      {/* .map() renders one ItemCard per item. key must be unique */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((item) => (
          <ItemCard key={item.id} {...item} badge="Offered" showAction={true} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-2 text-sm text-muted">No items found.</p>
      )}

      <RequestModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleAddRequest}
        categories={categories}
      />
    </div>
  );
}

export default BorrowPage;
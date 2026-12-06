import { useState } from "react";
import Navbar from "./components/Navbar";
import ItemList from "./components/ItemList";
import Footer from "./components/Footer";

// Array of objects: the data for the cards
const initialItems = [
  { id: 1, name: "Scientific Calculator", owner: "Maria", category: "Gadgets", status: "Available" },
  { id: 2, name: "Lab Gown", owner: "Josh", category: "Clothing", status: "Borrowed" },
  { id: 3, name: "Arduino Kit", owner: "Paolo", category: "Gadgets", status: "Available" },
  { id: 4, name: "Engineering Textbook", owner: "Ana", category: "Books", status: "Available" },
  { id: 5, name: "PE Uniform", owner: "Kyle", category: "Clothing", status: "Available" },
  { id: 6, name: "Drawing Set", owner: "Bea", category: "School Supplies", status: "Borrowed" },
];

function App() {
  const links = ["Dashboard", "Borrow", "Lend", "Peers", "Messages", "Profile"];

  // State: the items, the search text, and the selected category
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Gadgets", "Clothing", "Books", "School Supplies"];

  // Filter by category and search text before passing down
  const filteredItems = items.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <Navbar brand="Pahiram" links={links} />
      <main className="flex-1 p-6">
        <h2 className="mb-4 text-2xl font-bold text-white">Borrow</h2>
        <ItemList
          items={filteredItems}
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          categories={categories}
        />
      </main>
      <Footer text="© 2026 Pahiram" />
    </div>
  );
}

export default App;
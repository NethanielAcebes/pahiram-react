import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  const links = ["Dashboard", "Borrow", "Lend", "Peers", "Messages", "Profile"];

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <Navbar brand="Pahiram" links={links} />
      <main className="flex-1 p-6">
        <p className="text-gray-400">Items will go here.</p>
      </main>
      <Footer text="© 2026 Pahiram" />
    </div>
  );
}

export default App;
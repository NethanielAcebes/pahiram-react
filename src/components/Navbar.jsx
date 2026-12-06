import { useState } from "react";

// Navbar receives the app name and links as props (destructured)
function Navbar({ brand, links }) {
  // useState: tracks whether the mobile menu is open or closed
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-card px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-mint">{brand}</h1>

        {/* Hamburger button: only visible on mobile */}
        <button
          className="text-white md:hidden"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* Links: always shown on desktop */}
        <ul className="hidden gap-6 text-gray-300 md:flex">
          {links.map((link) => (
            <li key={link} className="cursor-pointer hover:text-mint">
              {link}
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile menu: only renders when open is true */}
      {open && (
        <ul className="mt-4 flex flex-col gap-3 text-gray-300 md:hidden">
          {links.map((link) => (
            <li key={link} className="cursor-pointer hover:text-mint">
              {link}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
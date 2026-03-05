import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Hotel } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/camere", label: "Camere" },
  { to: "/ristorante", label: "Ristorante" },
  { to: "/contatti", label: "Contatti" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 text-amber-700 font-bold text-xl">
            <Hotel className="w-7 h-7" />
            <span className="hidden sm:inline">Grand Hotel Bella Vista</span>
            <span className="sm:hidden">Bella Vista</span>
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors hover:text-amber-700 ${
                  location.pathname === link.to ? "text-amber-700 border-b-2 border-amber-700" : "text-gray-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden text-gray-600" onClick={() => setOpen(!open)}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t bg-white">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={`block px-4 py-3 text-sm font-medium border-b border-gray-100 ${
                location.pathname === link.to ? "text-amber-700 bg-amber-50" : "text-gray-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

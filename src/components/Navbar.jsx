import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-red-700 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div
            onDoubleClick={() => navigate("/admin/login")}
            className="cursor-pointer"
          >
            <p className="text-yellow-300 uppercase tracking-[0.3em] text-xs">
              Tulsi's
            </p>

            <h1
              className="text-white text-2xl md:text-3xl font-black"
              style={{
                fontFamily: "Playfair Display",
              }}
            >
              Rahul Motors
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-white hover:text-yellow-300 transition"
            >
              Home
            </Link>

            <Link
              to="/vehicles"
              className="text-white hover:text-yellow-300 transition"
            >
              Inventory
            </Link>

            <Link
              to="/sell-bike"
              className="text-white hover:text-yellow-300 transition"
            >
              Sell Bike
            </Link>

            <Link
              to="/contact"
              className="text-white hover:text-yellow-300 transition"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white text-3xl"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-red-800">
          <div className="flex flex-col p-5 space-y-4">

            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="text-white"
            >
              Home
            </Link>

            <Link
              to="/vehicles"
              onClick={() => setMenuOpen(false)}
              className="text-white"
            >
              Inventory
            </Link>

            <Link
              to="/sell-bike"
              onClick={() => setMenuOpen(false)}
              className="text-white"
            >
              Sell Bike
            </Link>

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="text-white"
            >
              Contact
            </Link>

          </div>
        </div>
      )}
    </nav>
  );
}

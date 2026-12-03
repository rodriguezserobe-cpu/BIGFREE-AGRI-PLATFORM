import { Leaf, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "About", href: "#about" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border">
      <nav className="max-w-7xl mx-auto px-5 lg:px-8 h-[72px] flex items-center justify-between">
        {/* LOGO */}
        <a href="#home" className="flex items-center gap-2.5 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center">
            <Leaf size={23} className="text-white" />
          </div>

          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-heading leading-tight">
              BIGFREE
            </h1>

            <p className="text-[9px] tracking-[2.5px] font-bold text-brand-500">
              AGRI PLATFORM
            </p>
          </div>
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden lg:flex items-center gap-1 bg-green-50 border border-green-200 rounded-full px-2 py-1.5 shadow-[0_4px_15px_rgba(19,132,71,0.08)]">
          {links.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className={`px-5 py-2.5 rounded-full whitespace-nowrap text-sm font-semibold transition-all duration-300 ${
                index === 0
                  ? "bg-green-700 text-white shadow-sm"
                  : "text-green-900 hover:bg-white hover:text-green-700"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* DESKTOP ACTIONS */}
        <div className="hidden lg:flex items-center gap-5">
          <Link
            to="/login"
            className="text-sm font-semibold text-heading hover:text-brand-500 transition"
          >
            Sign In
          </Link>

          <Link
            to="/register"
            className="bg-brand-500 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition shadow-sm"
          >
            Get Started
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-heading p-2 rounded-lg hover:bg-brand-50 transition"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-border px-5 py-4 shadow-lg">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-sm text-heading font-semibold hover:text-brand-500 transition"
            >
              {link.name}
            </a>
          ))}

          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center border border-border py-3 rounded-xl text-sm font-semibold text-heading"
            >
              Sign In
            </Link>

            <Link
              to="/register"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center bg-brand-500 text-white py-3 rounded-xl text-sm font-semibold"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

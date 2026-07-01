import { useEffect, useState } from "react";

const LINKS = [
  { label: "Shop", href: "#catalog" },
  { label: "New In", href: "#catalog" },
  { label: "About", href: "#footer" },
];

export default function Navbar({ cartCount, onCartClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        className={`glass-panel flex w-full max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-shadow sm:px-6 ${
          scrolled ? "shadow-lg" : ""
        }`}
      >
        <a href="#top" className="font-display text-xl tracking-wide text-[#4a3550] sm:text-2xl">
          Voile&nbsp;<span className="font-light italic text-[#a86b9c]">Atelier</span>
        </a>

        <ul className="hidden items-center gap-8 text-sm font-medium text-[#5b4a63] md:flex">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="transition-colors hover:text-[#a86b9c]">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={onCartClick}
            className="glass-panel-strong relative flex h-10 w-10 items-center justify-center rounded-full text-[#4a3550] transition-transform hover:scale-105 active:scale-95"
            aria-label="Open cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h1.5l1.2 12.6a2 2 0 0 0 2 1.8h9.4a2 2 0 0 0 2-1.7L21 8H6" />
              <circle cx="9.5" cy="20.5" r="1.4" fill="currentColor" stroke="none" />
              <circle cx="17" cy="20.5" r="1.4" fill="currentColor" stroke="none" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#a86b9c] text-[11px] font-semibold text-white shadow">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="glass-panel-strong flex h-10 w-10 items-center justify-center rounded-full text-[#4a3550] md:hidden"
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="glass-panel-strong absolute left-3 right-3 top-[4.5rem] rounded-2xl p-4 sm:hidden">
          <ul className="flex flex-col gap-3 text-center text-base font-medium text-[#5b4a63]">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={() => setMenuOpen(false)} className="block py-1">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

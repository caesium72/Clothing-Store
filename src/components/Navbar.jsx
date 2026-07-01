import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { label: "Shop", href: "#catalog" },
  { label: "About", href: "#footer" },
];

export default function Navbar({ cartCount, onCartClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      if (query) params.set("q", query);
      else params.delete("q");
      navigate({ pathname: "/", search: params.toString() }, { replace: true });
    }, 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        className={`glass-panel flex w-full max-w-6xl items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-shadow sm:px-6 ${
          scrolled ? "shadow-lg" : ""
        }`}
      >
        <Link to="/" className="font-display shrink-0 text-xl tracking-wide text-[color:var(--ink)] sm:text-2xl">
          Voile&nbsp;<span className="font-light italic text-[color:var(--accent)]">Atelier</span>
        </Link>

        <ul className="hidden items-center gap-8 text-sm font-medium text-[color:var(--ink-soft)] md:flex">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="transition-colors hover:text-[color:var(--accent)]">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden flex-1 items-center justify-end sm:flex">
          <div className="glass-input flex w-full max-w-xs items-center gap-2 rounded-full px-4 py-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 shrink-0 text-[color:var(--ink-faint)]">
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="m20 20-3.2-3.2" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dresses, knitwear…"
              className="w-full bg-transparent text-sm text-[color:var(--ink)] placeholder:text-[color:var(--input-placeholder)] focus:outline-none"
              aria-label="Search products"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchOpen((o) => !o)}
            className="glass-panel-strong flex h-10 w-10 items-center justify-center rounded-full text-[color:var(--ink)] sm:hidden"
            aria-label="Toggle search"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="m20 20-3.2-3.2" />
            </svg>
          </button>

          <ThemeToggle className="hidden sm:flex" />

          <button
            onClick={onCartClick}
            className="glass-panel-strong relative flex h-10 w-10 items-center justify-center rounded-full text-[color:var(--ink)] transition-transform hover:scale-105 active:scale-95"
            aria-label="Open cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h1.5l1.2 12.6a2 2 0 0 0 2 1.8h9.4a2 2 0 0 0 2-1.7L21 8H6" />
              <circle cx="9.5" cy="20.5" r="1.4" fill="currentColor" stroke="none" />
              <circle cx="17" cy="20.5" r="1.4" fill="currentColor" stroke="none" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[color:var(--accent)] text-[11px] font-semibold text-white shadow">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="glass-panel-strong flex h-10 w-10 items-center justify-center rounded-full text-[color:var(--ink)] md:hidden"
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

      {searchOpen && (
        <div className="glass-panel-strong absolute left-3 right-3 top-[4.5rem] rounded-2xl p-3 sm:hidden">
          <div className="glass-input flex items-center gap-2 rounded-full px-4 py-2.5">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 shrink-0 text-[color:var(--ink-faint)]">
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="m20 20-3.2-3.2" />
            </svg>
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dresses, knitwear…"
              className="w-full bg-transparent text-sm text-[color:var(--ink)] placeholder:text-[color:var(--input-placeholder)] focus:outline-none"
              aria-label="Search products"
            />
          </div>
        </div>
      )}

      {menuOpen && (
        <div className="glass-panel-strong absolute left-3 right-3 top-[4.5rem] rounded-2xl p-4 sm:hidden">
          <ul className="flex flex-col gap-3 text-center text-base font-medium text-[color:var(--ink-soft)]">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={() => setMenuOpen(false)} className="block py-1">
                  {link.label}
                </a>
              </li>
            ))}
            <li className="flex justify-center pt-2">
              <ThemeToggle />
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

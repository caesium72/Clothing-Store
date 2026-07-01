import { Link } from "react-router-dom";
import { STORE, buildWhatsAppOrderLink } from "../config/store";
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from "./icons";

const SOCIALS = [
  { label: "Instagram", href: STORE.instagramUrl, Icon: InstagramIcon },
  { label: "Facebook", href: STORE.facebookUrl, Icon: FacebookIcon },
  {
    label: "WhatsApp",
    href: buildWhatsAppOrderLink(`Hi ${STORE.name}! I have a question about your collection.`),
    Icon: WhatsAppIcon,
  },
];

export default function Footer() {
  return (
    <footer id="footer" className="relative px-3 pb-4 pt-8 sm:px-6">
      <div className="glass-panel mx-auto max-w-6xl rounded-[2rem] px-6 py-10 sm:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-xl text-[color:var(--ink)]">
              {STORE.name.split(" ")[0]}{" "}
              <span className="italic text-[color:var(--accent)]">{STORE.name.split(" ").slice(1).join(" ")}</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[color:var(--ink-muted)]">
              {STORE.tagline} Based in {STORE.city} — cash on delivery available nationwide.
            </p>
            <div className="mt-4 flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="glass-panel-strong flex h-9 w-9 items-center justify-center rounded-full text-[color:var(--ink)] transition-transform hover:scale-110"
                >
                  <s.Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">Shop</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-[color:var(--ink-muted)]">
              <li><a href="#catalog" className="hover:text-[color:var(--accent)]">Dresses</a></li>
              <li><a href="#catalog" className="hover:text-[color:var(--accent)]">Outerwear</a></li>
              <li><a href="#catalog" className="hover:text-[color:var(--accent)]">Knitwear</a></li>
              <li><a href="#catalog" className="hover:text-[color:var(--accent)]">Separates</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">Support</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-[color:var(--ink-muted)]">
              <li>
                <a href={buildWhatsAppOrderLink(`Hi ${STORE.name}! I have a question.`)} target="_blank" rel="noreferrer" className="hover:text-[color:var(--accent)]">
                  WhatsApp Us
                </a>
              </li>
              <li>
                <a href={`mailto:${STORE.email}`} className="hover:text-[color:var(--accent)]">
                  {STORE.email}
                </a>
              </li>
              <li className="text-[color:var(--ink-faint)]">Cash on Delivery · bKash & Nagad coming soon</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">Stay in Touch</p>
            <p className="mt-3 text-sm text-[color:var(--ink-muted)]">Get first access to new drops and private sales.</p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-3 flex gap-2">
              <input
                type="email"
                placeholder="you@email.com"
                className="glass-input w-full rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
              />
              <button className="shrink-0 rounded-full bg-[color:var(--brand)] px-4 py-2 text-sm font-semibold text-white transition-transform hover:scale-105 active:scale-95">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[color:var(--ink-faint)] sm:flex-row">
          <p>© {new Date().getFullYear()} {STORE.name}. All rights reserved.</p>
          <Link to="/admin/login" className="hover:text-[color:var(--accent)]">
            Store Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}

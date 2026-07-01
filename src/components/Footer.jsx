const SOCIALS = [
  { label: "Instagram", href: "#", icon: "M12 2.2c2.7 0 3 0 4.1.06 1 .05 1.6.2 2 .35.5.19.85.42 1.22.8.38.37.6.72.8 1.22.15.4.3 1 .35 2 .05 1.1.06 1.4.06 4.1s0 3-.06 4.1c-.05 1-.2 1.6-.35 2-.19.5-.42.85-.8 1.22-.37.38-.72.6-1.22.8-.4.15-1 .3-2 .35-1.1.05-1.4.06-4.1.06s-3 0-4.1-.06c-1-.05-1.6-.2-2-.35a3.3 3.3 0 0 1-1.22-.8 3.3 3.3 0 0 1-.8-1.22c-.15-.4-.3-1-.35-2C2.2 15 2.2 14.7 2.2 12s0-3 .06-4.1c.05-1 .2-1.6.35-2 .19-.5.42-.85.8-1.22.37-.38.72-.6 1.22-.8.4-.15 1-.3 2-.35C7.8 2.2 8.1 2.2 12 2.2Zm0 1.8c-2.66 0-2.97 0-4.02.06-.86.04-1.32.18-1.63.3-.41.16-.7.35-1 .65-.3.3-.5.6-.65 1-.12.32-.26.78-.3 1.64C4.34 8.7 4.34 9 4.34 12s0 3.3.06 4.35c.04.86.18 1.32.3 1.63.16.41.35.7.65 1 .3.3.6.5 1 .65.32.12.78.26 1.64.3 1.05.05 1.36.06 4.02.06s2.97 0 4.02-.06c.86-.04 1.32-.18 1.63-.3.41-.16.7-.35 1-.65.3-.3.5-.6.65-1 .12-.32.26-.78.3-1.64.05-1.05.06-1.36.06-4.02s0-2.97-.06-4.02c-.04-.86-.18-1.32-.3-1.63a2.6 2.6 0 0 0-.65-1 2.6 2.6 0 0 0-1-.65c-.32-.12-.78-.26-1.64-.3C14.97 4 14.66 4 12 4Zm0 3.4a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2Zm0 1.8a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Zm4.8-2.06a1.08 1.08 0 1 1 0 2.15 1.08 1.08 0 0 1 0-2.15Z" },
  { label: "Pinterest", href: "#", icon: "M12 2a10 10 0 0 0-3.65 19.3c-.05-.8-.09-2.02.02-2.9.1-.78.66-4.98.66-4.98s-.17-.34-.17-.83c0-.79.46-1.37 1.02-1.37.49 0 .72.36.72.8 0 .49-.31 1.22-.47 1.9-.13.56.29 1.03.85 1.03 1.02 0 1.8-1.08 1.8-2.63 0-1.38-.99-2.34-2.4-2.34-1.64 0-2.6 1.22-2.6 2.49 0 .49.19.02.42 1.29.04.16.02.3-.1.42a11.5 11.5 0 0 1-.35.4c-.12.05-.25 0-.34-.12-.4-.5-.65-1.16-.65-2.09 0-1.7 1.24-3.27 3.57-3.27 1.87 0 3.33 1.34 3.33 3.12 0 1.86-1.17 3.36-2.8 3.36-.55 0-1.06-.29-1.24-.62l-.34 1.27c-.12.47-.45 1.06-.67 1.42A10 10 0 1 0 12 2Z" },
  { label: "TikTok", href: "#", icon: "M14.5 2h2.6c.15 1.15.7 2.2 1.55 2.98a4.9 4.9 0 0 0 2.85 1.24v2.6a7.4 7.4 0 0 1-4.4-1.42v6.9a5.9 5.9 0 1 1-5.9-5.9c.2 0 .4.01.6.04v2.7a3.2 3.2 0 1 0 2.3 3.07V2Z" },
];

export default function Footer() {
  return (
    <footer id="footer" className="relative px-3 pb-4 pt-8 sm:px-6">
      <div className="glass-panel mx-auto max-w-6xl rounded-[2rem] px-6 py-10 sm:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-xl text-[#3d2c45]">
              Voile <span className="italic text-[#a86b9c]">Atelier</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#6b5a72]">
              Fluid, considered clothing for everyday elegance. Designed in small batches,
              made to move with you.
            </p>
            <div className="mt-4 flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="glass-panel-strong flex h-9 w-9 items-center justify-center rounded-full text-[#4a3550] transition-transform hover:scale-110"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                    <path d={s.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4a3550]">Shop</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-[#6b5a72]">
              <li><a href="#catalog" className="hover:text-[#a86b9c]">Dresses</a></li>
              <li><a href="#catalog" className="hover:text-[#a86b9c]">Outerwear</a></li>
              <li><a href="#catalog" className="hover:text-[#a86b9c]">Knitwear</a></li>
              <li><a href="#catalog" className="hover:text-[#a86b9c]">Separates</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4a3550]">Support</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-[#6b5a72]">
              <li><a href="#" className="hover:text-[#a86b9c]">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-[#a86b9c]">Size Guide</a></li>
              <li><a href="#" className="hover:text-[#a86b9c]">Contact Us</a></li>
              <li><a href="#" className="hover:text-[#a86b9c]">FAQ</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4a3550]">Stay in Touch</p>
            <p className="mt-3 text-sm text-[#6b5a72]">Get first access to new drops and private sales.</p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-3 flex gap-2">
              <input
                type="email"
                placeholder="you@email.com"
                className="glass-panel-strong w-full rounded-full px-4 py-2 text-sm text-[#3d2c45] placeholder:text-[#9c8ba0] focus:outline-none focus:ring-2 focus:ring-[#a86b9c]/40"
              />
              <button className="shrink-0 rounded-full bg-[#3d2c45] px-4 py-2 text-sm font-semibold text-white transition-transform hover:scale-105 active:scale-95">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/50 pt-6 text-xs text-[#8a7a90] sm:flex-row">
          <p>© {new Date().getFullYear()} Voile Atelier. All rights reserved.</p>
          <p>Front-end showcase — no real transactions are processed.</p>
        </div>
      </div>
    </footer>
  );
}

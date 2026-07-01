import { useEffect, useState } from "react";
import MediaGallery from "./MediaGallery";
import { formatBDT } from "../lib/currency";

export default function ProductModal({ product, onClose, onAddToCart }) {
  const sizes = product.sizes ?? [];
  const colors = product.colors ?? [];
  const [size, setSize] = useState(sizes[Math.floor(sizes.length / 2)] ?? null);
  const [color, setColor] = useState(colors[0] ?? null);
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleAdd = () => {
    onAddToCart(product, { size, color, qty });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <button
        className="absolute inset-0 backdrop-blur-sm"
        style={{ background: "var(--overlay-bg)" }}
        onClick={onClose}
        aria-label="Close product detail"
      />

      <div className="glass-panel-strong animate-pop-in relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-[2rem] sm:grid-cols-2">
        <button
          onClick={onClose}
          className="glass-panel absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full text-[color:var(--ink)]"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="relative aspect-[4/5] sm:aspect-auto">
          <MediaGallery media={product.product_media ?? []} seed={`detail-${product.id}`} className="h-full" />
          {product.badge && (
            <span className="glass-panel-strong absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ink)]">
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[color:var(--accent)]">
            {product.category}
          </p>
          <h2 className="font-display mt-1 text-2xl text-[color:var(--ink)] sm:text-3xl">{product.name}</h2>
          <p className="mt-2 text-xl font-semibold text-[color:var(--ink)]">{formatBDT(product.price_bdt)}</p>
          <p className="mt-4 text-sm leading-relaxed text-[color:var(--ink-soft)]">{product.description}</p>

          {colors.length > 0 && (
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
                Color — <span className="font-normal normal-case text-[color:var(--ink-muted)]">{color?.name}</span>
              </p>
              <div className="mt-2 flex gap-2">
                {colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c)}
                    className={`h-9 w-9 rounded-full ring-2 ring-offset-2 ring-offset-transparent transition-transform hover:scale-110 ${
                      color?.name === c.name ? "ring-[color:var(--accent)]" : "ring-transparent"
                    }`}
                    style={{ background: c.hex }}
                    aria-label={c.name}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          )}

          {sizes.length > 0 && (
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">Size — {size}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`h-10 min-w-10 rounded-xl px-3 text-sm font-medium transition-all ${
                      size === s
                        ? "bg-[color:var(--brand)] text-white shadow"
                        : "glass-panel text-[color:var(--ink)] hover:bg-white/30"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">Qty</p>
            <div className="glass-panel flex items-center rounded-full">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-9 w-9 items-center justify-center text-lg text-[color:var(--ink)]"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-6 text-center text-sm font-medium text-[color:var(--ink)]">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(9, q + 1))}
                className="flex h-9 w-9 items-center justify-center text-lg text-[color:var(--ink)]"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleAdd}
            className={`mt-8 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all active:scale-95 ${
              justAdded ? "bg-[color:var(--success)]" : "bg-[color:var(--brand)] hover:scale-[1.02]"
            }`}
          >
            {justAdded ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-4 w-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12l5 5L20 7" />
                </svg>
                Added to Bag
              </>
            ) : (
              `Add to Bag — ${formatBDT(product.price_bdt * qty)}`
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

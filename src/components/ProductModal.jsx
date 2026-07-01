import { useEffect, useState } from "react";
import ModelPlaceholder from "./ModelPlaceholder";

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [size, setSize] = useState(product.sizes[Math.floor(product.sizes.length / 2)]);
  const [color, setColor] = useState(product.colors[0]);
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
        className="absolute inset-0 bg-[#2a1f30]/40 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close product detail"
      />

      <div className="glass-panel-strong animate-pop-in relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-[2rem] sm:grid-cols-2">
        <button
          onClick={onClose}
          className="glass-panel absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full text-[#4a3550]"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="relative aspect-[4/5] sm:aspect-auto">
          <ModelPlaceholder palette={product.palette} seed={`detail-${product.id}`} className="h-full w-full" />
          {product.badge && (
            <span className="glass-panel-strong absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#4a3550]">
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#a86b9c]">{product.category}</p>
          <h2 className="font-display mt-1 text-2xl text-[#3d2c45] sm:text-3xl">{product.name}</h2>
          <p className="mt-2 text-xl font-semibold text-[#3d2c45]">${product.price}</p>
          <p className="mt-4 text-sm leading-relaxed text-[#5b4a63]">{product.description}</p>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4a3550]">
              Color — <span className="font-normal normal-case text-[#6b5a72]">{color.name}</span>
            </p>
            <div className="mt-2 flex gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c)}
                  className={`h-9 w-9 rounded-full ring-2 ring-offset-2 ring-offset-transparent transition-transform hover:scale-110 ${
                    color.name === c.name ? "ring-[#a86b9c]" : "ring-transparent"
                  }`}
                  style={{ background: c.hex }}
                  aria-label={c.name}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4a3550]">Size — {size}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`h-10 min-w-10 rounded-xl px-3 text-sm font-medium transition-all ${
                    size === s
                      ? "bg-[#3d2c45] text-white shadow"
                      : "glass-panel text-[#4a3550] hover:bg-white/50"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4a3550]">Qty</p>
            <div className="glass-panel flex items-center rounded-full">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-9 w-9 items-center justify-center text-lg text-[#4a3550]"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-6 text-center text-sm font-medium text-[#3d2c45]">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(9, q + 1))}
                className="flex h-9 w-9 items-center justify-center text-lg text-[#4a3550]"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleAdd}
            className={`mt-8 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all active:scale-95 ${
              justAdded ? "bg-emerald-600 shadow-emerald-600/30" : "bg-[#3d2c45] shadow-[#3d2c45]/25 hover:scale-[1.02]"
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
              `Add to Bag — $${product.price * qty}`
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

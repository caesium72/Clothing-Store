import MediaFrame from "./MediaFrame";
import { formatBDT } from "../lib/currency";

export default function ProductCard({ product, onView, onQuickAdd }) {
  const media = [...(product.product_media ?? [])].sort((a, b) => a.sort_order - b.sort_order)[0] ?? null;

  return (
    <div className="glass-panel group flex flex-col overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      <button
        onClick={() => onView(product)}
        className="relative aspect-[3/4] w-full overflow-hidden"
        aria-label={`View ${product.name}`}
      >
        <MediaFrame
          media={media}
          seed={product.id}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="glass-panel-strong absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ink)]">
            {product.badge}
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[color:var(--accent)]">
          {product.category}
        </p>
        <button onClick={() => onView(product)} className="mt-1 text-left">
          <h3 className="font-display text-lg text-[color:var(--ink)]">{product.name}</h3>
        </button>
        <p className="mt-1 line-clamp-2 text-sm text-[color:var(--ink-muted)]">{product.tagline}</p>

        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="text-lg font-semibold text-[color:var(--ink)]">{formatBDT(product.price_bdt)}</span>
          <button
            onClick={() => onQuickAdd(product)}
            className="rounded-full bg-[color:var(--brand)] px-4 py-2 text-xs font-semibold text-white transition-transform hover:scale-105 active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

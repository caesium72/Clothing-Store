import { useState } from "react";
import ProductCard from "./ProductCard";
import { useProducts } from "../hooks/useProducts";
import { CATEGORIES as CATEGORY_LIST } from "../config/categories";

const CATEGORIES = ["All", ...CATEGORY_LIST];

export default function ProductGrid({ search = "", onView, onQuickAdd }) {
  const [active, setActive] = useState("All");
  const { products, loading, error } = useProducts({ search, category: active });

  return (
    <section id="catalog" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--accent)]">
          The Catalog
        </span>
        <h2 className="font-display mt-3 text-3xl text-[color:var(--ink)] sm:text-4xl">
          {search ? `Results for "${search}"` : "Shop the Full Edit"}
        </h2>
        <p className="mt-3 text-[color:var(--ink-muted)]">
          Every piece designed to drape, move, and layer effortlessly — from studio mornings to golden-hour evenings.
        </p>
      </div>

      <div className="glass-panel mx-auto mt-8 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full p-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-5 ${
              active === cat
                ? "bg-[color:var(--brand)] text-white shadow"
                : "text-[color:var(--ink-soft)] hover:bg-white/30"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {error === "not-configured" && (
        <div className="glass-panel mx-auto mt-10 max-w-xl rounded-2xl p-6 text-center text-sm text-[color:var(--ink-muted)]">
          Supabase isn't connected yet, so the live catalog can't load. Copy{" "}
          <code className="rounded bg-black/5 px-1.5 py-0.5">.env.example</code> to{" "}
          <code className="rounded bg-black/5 px-1.5 py-0.5">.env.local</code> and add your
          project URL and anon key.
        </div>
      )}

      {loading && (
        <div className="mt-16 flex justify-center">
          <div className="glass-panel rounded-full px-6 py-3 text-sm text-[color:var(--ink-muted)]">
            Loading pieces…
          </div>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="mt-16 flex justify-center">
          <div className="glass-panel rounded-2xl px-6 py-8 text-center text-sm text-[color:var(--ink-muted)]">
            No pieces found. Try a different search or category.
          </div>
        </div>
      )}

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onView={onView} onQuickAdd={onQuickAdd} />
        ))}
      </div>
    </section>
  );
}

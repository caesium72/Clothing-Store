import { useState } from "react";
import { CATEGORIES, PRODUCTS } from "../data/products";
import ProductCard from "./ProductCard";

export default function ProductGrid({ onView, onQuickAdd }) {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);

  return (
    <section id="catalog" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a86b9c]">The Catalog</span>
        <h2 className="font-display mt-3 text-3xl text-[#3d2c45] sm:text-4xl">Shop the Full Edit</h2>
        <p className="mt-3 text-[#6b5a72]">
          Every piece designed to drape, move, and layer effortlessly — from studio mornings to golden-hour evenings.
        </p>
      </div>

      <div className="glass-panel mx-auto mt-8 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full p-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-5 ${
              active === cat ? "bg-[#3d2c45] text-white shadow" : "text-[#5b4a63] hover:bg-white/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} onView={onView} onQuickAdd={onQuickAdd} />
        ))}
      </div>
    </section>
  );
}

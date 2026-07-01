import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient";
import MediaFrame from "../../components/MediaFrame";
import { formatBDT } from "../../lib/currency";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    const { data, error: err } = await supabase
      .from("products")
      .select("*, product_media(*)")
      .order("created_at", { ascending: false });
    if (err) setError(err.message);
    else setProducts(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const toggleActive = async (product) => {
    await supabase.from("products").update({ is_active: !product.is_active }).eq("id", product.id);
    load();
  };

  const remove = async (product) => {
    if (!window.confirm(`Delete "${product.name}"? This can't be undone.`)) return;
    await supabase.from("products").delete().eq("id", product.id);
    load();
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl text-[color:var(--ink)]">Products</h1>
          <p className="text-sm text-[color:var(--ink-muted)]">{products.length} total</p>
        </div>
        <Link
          to="/admin/products/new"
          className="rounded-full bg-[color:var(--brand)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          + Add Product
        </Link>
      </div>

      {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
      {loading && <p className="mt-8 text-sm text-[color:var(--ink-muted)]">Loading…</p>}

      {!loading && products.length === 0 && (
        <div className="glass-panel mt-6 rounded-2xl p-8 text-center text-sm text-[color:var(--ink-muted)]">
          No products yet. Add your first piece to get the storefront live.
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => {
          const media = [...(product.product_media ?? [])].sort((a, b) => a.sort_order - b.sort_order)[0] ?? null;
          return (
            <div key={product.id} className="glass-panel flex gap-3 rounded-2xl p-3">
              <MediaFrame media={media} seed={product.id} className="h-24 w-20 shrink-0 rounded-xl" />
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <p className="truncate font-display text-sm text-[color:var(--ink)]">{product.name}</p>
                  {!product.is_active && (
                    <span className="shrink-0 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-600">
                      Hidden
                    </span>
                  )}
                </div>
                <p className="text-xs text-[color:var(--ink-faint)]">{product.category}</p>
                <p className="mt-1 text-sm font-semibold text-[color:var(--ink)]">{formatBDT(product.price_bdt)}</p>
                <div className="mt-auto flex gap-2 pt-2 text-xs font-medium">
                  <Link to={`/admin/products/${product.id}/edit`} className="text-[color:var(--accent)] hover:underline">
                    Edit
                  </Link>
                  <button onClick={() => toggleActive(product)} className="text-[color:var(--ink-muted)] hover:underline">
                    {product.is_active ? "Hide" : "Show"}
                  </button>
                  <button onClick={() => remove(product)} className="text-red-500 hover:underline">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

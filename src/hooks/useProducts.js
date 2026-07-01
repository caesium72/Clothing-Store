import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";

export function useProducts({ search = "", category = "All" } = {}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      setError("not-configured");
      return;
    }

    let cancelled = false;
    setLoading(true);

    async function run() {
      let query = supabase
        .from("products")
        .select("*, product_media(*)")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (category && category !== "All") {
        query = query.eq("category", category);
      }

      if (search.trim()) {
        const term = search.trim().replace(/[%,]/g, "");
        query = query.or(
          `name.ilike.%${term}%,description.ilike.%${term}%,category.ilike.%${term}%,tagline.ilike.%${term}%`
        );
      }

      const { data, error: err } = await query;
      if (cancelled) return;

      if (err) {
        setError(err.message);
        setProducts([]);
      } else {
        setProducts(data ?? []);
        setError(null);
      }
      setLoading(false);
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [search, category]);

  return { products, loading, error };
}

export async function fetchProductById(id) {
  const { data, error } = await supabase
    .from("products")
    .select("*, product_media(*)")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

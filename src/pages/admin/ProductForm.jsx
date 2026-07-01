import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient";
import MediaFrame from "../../components/MediaFrame";
import { CATEGORIES as CATEGORY_OPTIONS } from "../../config/categories";

const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL", "XXL"];

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function mediaTypeFor(file) {
  if (file.type.startsWith("video/")) return "video";
  if (file.type === "image/gif") return "gif";
  return "image";
}

export default function ProductForm() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    slug: "",
    category: CATEGORY_OPTIONS[0],
    tagline: "",
    description: "",
    price_bdt: "",
    badge: "",
    is_active: true,
  });
  const [sizes, setSizes] = useState(["S", "M", "L"]);
  const [customSize, setCustomSize] = useState("");
  const [colors, setColors] = useState([{ name: "", hex: "#a86b9c" }]);
  const [slugTouched, setSlugTouched] = useState(false);

  const [media, setMedia] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isEditMode) return;
    (async () => {
      const { data, error: err } = await supabase
        .from("products")
        .select("*, product_media(*)")
        .eq("id", id)
        .single();
      if (err) {
        setError(err.message);
        setLoading(false);
        return;
      }
      setForm({
        name: data.name ?? "",
        slug: data.slug ?? "",
        category: data.category ?? CATEGORY_OPTIONS[0],
        tagline: data.tagline ?? "",
        description: data.description ?? "",
        price_bdt: data.price_bdt ?? "",
        badge: data.badge ?? "",
        is_active: data.is_active,
      });
      setSizes(data.sizes ?? []);
      setColors(data.colors?.length ? data.colors : [{ name: "", hex: "#a86b9c" }]);
      setMedia((data.product_media ?? []).sort((a, b) => a.sort_order - b.sort_order));
      setSlugTouched(true);
      setLoading(false);
    })();
  }, [id, isEditMode]);

  const updateField = (field) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((f) => ({
      ...f,
      [field]: value,
      ...(field === "name" && !slugTouched ? { slug: slugify(value) } : {}),
    }));
  };

  const toggleSize = (size) => {
    setSizes((s) => (s.includes(size) ? s.filter((x) => x !== size) : [...s, size]));
  };

  const addCustomSize = () => {
    const trimmed = customSize.trim().toUpperCase();
    if (trimmed && !sizes.includes(trimmed)) setSizes((s) => [...s, trimmed]);
    setCustomSize("");
  };

  const updateColor = (index, field, value) => {
    setColors((c) => c.map((col, i) => (i === index ? { ...col, [field]: value } : col)));
  };

  const addColor = () => setColors((c) => [...c, { name: "", hex: "#a86b9c" }]);
  const removeColor = (index) => setColors((c) => c.filter((_, i) => i !== index));

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      name: form.name,
      slug: form.slug || slugify(form.name),
      category: form.category,
      tagline: form.tagline || null,
      description: form.description || null,
      price_bdt: Number(form.price_bdt) || 0,
      sizes,
      colors: colors.filter((c) => c.name.trim()),
      badge: form.badge || null,
      is_active: form.is_active,
    };

    if (isEditMode) {
      const { error: err } = await supabase.from("products").update(payload).eq("id", id);
      setSaving(false);
      if (err) return setError(err.message);
      navigate("/admin/products");
    } else {
      const { data, error: err } = await supabase.from("products").insert(payload).select().single();
      setSaving(false);
      if (err) return setError(err.message);
      navigate(`/admin/products/${data.id}/edit`, { replace: true });
    }
  };

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setUploading(true);
    setError(null);

    let sortOrder = media.length;
    for (const file of files) {
      const path = `${id}/${crypto.randomUUID()}-${file.name}`;
      const { error: uploadErr } = await supabase.storage.from("product-media").upload(path, file);
      if (uploadErr) {
        setError(uploadErr.message);
        continue;
      }
      const { data: urlData } = supabase.storage.from("product-media").getPublicUrl(path);
      const { data: row, error: insertErr } = await supabase
        .from("product_media")
        .insert({
          product_id: id,
          media_type: mediaTypeFor(file),
          url: urlData.publicUrl,
          sort_order: sortOrder++,
        })
        .select()
        .single();
      if (insertErr) {
        setError(insertErr.message);
        continue;
      }
      setMedia((m) => [...m, row]);
    }
    setUploading(false);
    e.target.value = "";
  };

  const removeMedia = async (item) => {
    await supabase.from("product_media").delete().eq("id", item.id);
    setMedia((m) => m.filter((x) => x.id !== item.id));
  };

  if (loading) {
    return <p className="text-sm text-[color:var(--ink-muted)]">Loading…</p>;
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3">
        <Link to="/admin/products" className="text-sm text-[color:var(--ink-muted)] hover:underline">
          ← Products
        </Link>
      </div>
      <h1 className="font-display mt-2 text-2xl text-[color:var(--ink)]">
        {isEditMode ? "Edit Product" : "New Product"}
      </h1>

      <form onSubmit={handleSave} className="glass-panel mt-6 flex flex-col gap-5 rounded-2xl p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
              Name
            </label>
            <input
              required
              value={form.name}
              onChange={updateField("name")}
              className="glass-input w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
              Slug
            </label>
            <input
              required
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true);
                setForm((f) => ({ ...f, slug: slugify(e.target.value) }));
              }}
              className="glass-input w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
              Category
            </label>
            <select
              value={form.category}
              onChange={updateField("category")}
              className="glass-input w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
            >
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
              Price (BDT)
            </label>
            <input
              required
              type="number"
              min="0"
              step="1"
              value={form.price_bdt}
              onChange={updateField("price_bdt")}
              className="glass-input w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
            Tagline
          </label>
          <input
            value={form.tagline}
            onChange={updateField("tagline")}
            placeholder="Short one-liner shown on the product card"
            className="glass-input w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
            Description
          </label>
          <textarea
            rows={4}
            value={form.description}
            onChange={updateField("description")}
            className="glass-input w-full resize-none rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
              Badge (optional)
            </label>
            <input
              value={form.badge}
              onChange={updateField("badge")}
              placeholder="New, Bestseller…"
              className="glass-input w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
            />
          </div>
          <div className="flex items-end pb-2.5">
            <label className="flex items-center gap-2 text-sm text-[color:var(--ink)]">
              <input type="checkbox" checked={form.is_active} onChange={updateField("is_active")} className="h-4 w-4" />
              Visible on storefront
            </label>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">Sizes</p>
          <div className="flex flex-wrap gap-2">
            {SIZE_OPTIONS.map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => toggleSize(s)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  sizes.includes(s) ? "bg-[color:var(--brand)] text-white" : "glass-panel text-[color:var(--ink)]"
                }`}
              >
                {s}
              </button>
            ))}
            {sizes
              .filter((s) => !SIZE_OPTIONS.includes(s))
              .map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => toggleSize(s)}
                  className="rounded-lg bg-[color:var(--brand)] px-3 py-1.5 text-sm font-medium text-white"
                >
                  {s} ✕
                </button>
              ))}
            <div className="flex items-center gap-1">
              <input
                value={customSize}
                onChange={(e) => setCustomSize(e.target.value)}
                placeholder="Custom"
                className="glass-input w-20 rounded-lg px-2 py-1.5 text-sm focus:outline-none"
              />
              <button
                type="button"
                onClick={addCustomSize}
                className="glass-panel rounded-lg px-2.5 py-1.5 text-sm text-[color:var(--ink)]"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">Colors</p>
          <div className="flex flex-col gap-2">
            {colors.map((c, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="color"
                  value={c.hex}
                  onChange={(e) => updateColor(i, "hex", e.target.value)}
                  className="h-9 w-9 shrink-0 cursor-pointer rounded-lg border-0"
                />
                <input
                  value={c.name}
                  onChange={(e) => updateColor(i, "name", e.target.value)}
                  placeholder="Color name"
                  className="glass-input flex-1 rounded-lg px-3 py-2 text-sm focus:outline-none"
                />
                <button type="button" onClick={() => removeColor(i)} className="text-sm text-red-500">
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addColor}
              className="glass-panel w-fit rounded-lg px-3 py-1.5 text-sm text-[color:var(--ink)]"
            >
              + Add color
            </button>
          </div>
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={saving}
          className="w-fit rounded-full bg-[color:var(--brand)] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 active:scale-95 disabled:opacity-60"
        >
          {saving ? "Saving…" : isEditMode ? "Save Changes" : "Create Product"}
        </button>
      </form>

      {isEditMode && (
        <div className="glass-panel mt-6 rounded-2xl p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
            Media — images, GIFs & videos
          </p>
          <p className="mt-1 text-xs text-[color:var(--ink-faint)]">
            The first item is used as the product's cover image.
          </p>

          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {media.map((item) => (
              <div key={item.id} className="group relative aspect-[3/4] overflow-hidden rounded-xl">
                <MediaFrame media={item} seed={item.id} className="h-full w-full" />
                <button
                  type="button"
                  onClick={() => removeMedia(item)}
                  className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100"
                  aria-label="Remove media"
                >
                  ✕
                </button>
                <span className="absolute bottom-1 left-1 rounded bg-black/60 px-1.5 py-0.5 text-[9px] uppercase text-white">
                  {item.media_type}
                </span>
              </div>
            ))}

            <label className="glass-panel flex aspect-[3/4] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl text-xs font-medium text-[color:var(--ink-muted)] transition-colors hover:bg-white/30">
              {uploading ? "Uploading…" : "+ Add media"}
              <input
                type="file"
                accept="image/*,video/*"
                multiple
                onChange={handleUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}

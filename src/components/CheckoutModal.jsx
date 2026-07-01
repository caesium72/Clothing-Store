import { useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";
import { formatBDT } from "../lib/currency";
import { STORE, buildWhatsAppOrderLink } from "../config/store";
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from "./icons";

function buildOrderMessage(items, subtotal) {
  const lines = items.map(
    (i) => `• ${i.name} (${i.size ?? "-"}${i.color ? `, ${i.color.name}` : ""}) x${i.qty} — ${formatBDT(i.price * i.qty)}`
  );
  return [`Hi ${STORE.name}! I'd like to order:`, "", ...lines, "", `Subtotal: ${formatBDT(subtotal)}`].join("\n");
}

export default function CheckoutModal({ items, subtotal, onClose, onOrderPlaced }) {
  const [form, setForm] = useState({ name: "", phone: "", address: "", note: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [placed, setPlaced] = useState(false);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const message = buildOrderMessage(items, subtotal);
  const whatsappLink = buildWhatsAppOrderLink(message);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isSupabaseConfigured) {
      setError("Ordering isn't connected yet — please message us on WhatsApp instead.");
      return;
    }
    setSubmitting(true);
    setError(null);

    const { error: err } = await supabase.from("orders").insert({
      customer_name: form.name,
      phone: form.phone,
      address: form.address,
      note: form.note || null,
      items: items.map((i) => ({
        product_id: i.id,
        name: i.name,
        price_bdt: i.price,
        qty: i.qty,
        size: i.size,
        color: i.color?.name ?? null,
      })),
      subtotal_bdt: subtotal,
      payment_method: "cod",
    });

    setSubmitting(false);
    if (err) {
      setError(err.message);
      return;
    }
    setPlaced(true);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6">
      <button
        className="absolute inset-0 backdrop-blur-sm"
        style={{ background: "var(--overlay-bg)" }}
        onClick={onClose}
        aria-label="Close checkout"
      />

      <div className="glass-panel-strong animate-pop-in relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[2rem] p-6 sm:p-8">
        <button
          onClick={onClose}
          className="glass-panel absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[color:var(--ink)]"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {placed ? (
          <div className="flex flex-col items-center py-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--success)]/15 text-[color:var(--success)]">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-7 w-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12l5 5L20 7" />
              </svg>
            </div>
            <h2 className="font-display mt-4 text-2xl text-[color:var(--ink)]">Order placed!</h2>
            <p className="mt-2 max-w-sm text-sm text-[color:var(--ink-soft)]">
              Thanks, {form.name.split(" ")[0] || "friend"} — we'll call {form.phone} to confirm your Cash on
              Delivery order. You can also message us now so we can start packing right away.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Confirm on WhatsApp
            </a>
            <button
              onClick={onOrderPlaced}
              className="mt-3 text-sm font-medium text-[color:var(--ink-muted)] underline-offset-2 hover:underline"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <h2 className="font-display text-2xl text-[color:var(--ink)]">Checkout</h2>
            <p className="mt-1 text-sm text-[color:var(--ink-muted)]">Subtotal: {formatBDT(subtotal)}</p>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
                  Full name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={update("name")}
                  className="glass-input w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
                  Phone number
                </label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={update("phone")}
                  className="glass-input w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
                  placeholder="01XXXXXXXXX"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
                  Delivery address
                </label>
                <textarea
                  required
                  rows={2}
                  value={form.address}
                  onChange={update("address")}
                  className="glass-input w-full resize-none rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
                  placeholder="House, road, area, city"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
                  Note (optional)
                </label>
                <input
                  value={form.note}
                  onChange={update("note")}
                  className="glass-input w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
                  placeholder="Preferred delivery time, etc."
                />
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
                  Payment method
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="glass-panel flex flex-col items-center gap-1 rounded-xl border-2 border-[color:var(--accent)] px-2 py-3 text-center">
                    <span className="text-sm font-semibold text-[color:var(--ink)]">Cash on Delivery</span>
                    <span className="text-[10px] text-[color:var(--ink-faint)]">Pay when it arrives</span>
                  </div>
                  <div className="glass-panel flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-3 text-center opacity-50">
                    <span className="text-sm font-semibold text-[color:var(--ink)]">bKash</span>
                    <span className="text-[10px] text-[color:var(--ink-faint)]">Coming soon</span>
                  </div>
                  <div className="glass-panel flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-3 text-center opacity-50">
                    <span className="text-sm font-semibold text-[color:var(--ink)]">Nagad</span>
                    <span className="text-[10px] text-[color:var(--ink-faint)]">Coming soon</span>
                  </div>
                </div>
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--brand)] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-60"
              >
                {submitting ? "Placing order…" : `Place Order — ${formatBDT(subtotal)}`}
              </button>
            </form>

            <div className="mt-6 flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-[color:var(--ink-faint)]">
              <span className="h-px flex-1 bg-white/15" />
              Or finish your order via
              <span className="h-px flex-1 bg-white/15" />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="glass-panel flex flex-col items-center gap-1.5 rounded-xl py-3 text-xs font-semibold text-[color:var(--ink)] transition-transform hover:scale-105"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                WhatsApp
              </a>
              <a
                href={STORE.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-panel flex flex-col items-center gap-1.5 rounded-xl py-3 text-xs font-semibold text-[color:var(--ink)] transition-transform hover:scale-105"
              >
                <FacebookIcon className="h-5 w-5 text-[#1877F2]" />
                Facebook
              </a>
              <a
                href={STORE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-panel flex flex-col items-center gap-1.5 rounded-xl py-3 text-xs font-semibold text-[color:var(--ink)] transition-transform hover:scale-105"
              >
                <InstagramIcon className="h-5 w-5 text-[#E1306C]" />
                Instagram
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

import { useState } from "react";
import MediaFrame from "./MediaFrame";
import CheckoutModal from "./CheckoutModal";
import { useCart } from "../context/CartContext";
import { formatBDT } from "../lib/currency";

export default function CartDrawer({ open, onClose }) {
  const { items, removeItem, updateQty, subtotal, clearCart } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <>
      <div
        className={`fixed inset-0 z-50 backdrop-blur-sm transition-opacity ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        style={{ background: "var(--overlay-bg)" }}
        onClick={onClose}
      />

      <aside
        className={`glass-panel-strong fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col rounded-l-[2rem] transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 p-5">
          <h2 className="font-display text-xl text-[color:var(--ink)]">Your Bag ({items.length})</h2>
          <button
            onClick={onClose}
            className="glass-panel flex h-9 w-9 items-center justify-center rounded-full text-[color:var(--ink)]"
            aria-label="Close cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-[color:var(--ink-muted)]">
              <p className="text-4xl">🛍️</p>
              <p className="font-medium">Your bag is empty</p>
              <p className="text-sm">Add something beautiful.</p>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li key={item.key} className="glass-panel flex gap-3 rounded-2xl p-3">
                  <MediaFrame media={item.image} seed={`cart-${item.id}`} className="h-20 w-16 shrink-0 rounded-xl" />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-sm text-[color:var(--ink)]">{item.name}</p>
                      <button
                        onClick={() => removeItem(item.key)}
                        className="text-xs text-[color:var(--accent)] hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-[color:var(--ink-muted)]">
                      {item.size} {item.color ? `· ${item.color.name}` : ""}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-full bg-white/10">
                        <button
                          onClick={() => updateQty(item.key, item.qty - 1)}
                          className="flex h-7 w-7 items-center justify-center text-[color:var(--ink)]"
                        >
                          −
                        </button>
                        <span className="w-5 text-center text-xs font-medium text-[color:var(--ink)]">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.key, item.qty + 1)}
                          className="flex h-7 w-7 items-center justify-center text-[color:var(--ink)]"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[color:var(--ink)]">{formatBDT(item.price * item.qty)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-white/10 p-5">
          <div className="mb-3 flex items-center justify-between text-sm text-[color:var(--ink-soft)]">
            <span>Subtotal</span>
            <span className="text-base font-semibold text-[color:var(--ink)]">{formatBDT(subtotal)}</span>
          </div>
          <p className="mb-4 text-xs text-[color:var(--ink-faint)]">Delivery charges confirmed at checkout.</p>
          <button
            onClick={() => setCheckoutOpen(true)}
            disabled={items.length === 0}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--brand)] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Checkout
          </button>
        </div>
      </aside>

      {checkoutOpen && (
        <CheckoutModal
          items={items}
          subtotal={subtotal}
          onClose={() => setCheckoutOpen(false)}
          onOrderPlaced={() => {
            clearCart();
            setCheckoutOpen(false);
            onClose();
          }}
        />
      )}
    </>
  );
}

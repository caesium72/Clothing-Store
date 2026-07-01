import { useState } from "react";
import ModelPlaceholder from "./ModelPlaceholder";

export default function CartDrawer({ open, items, onClose, onRemove, onUpdateQty }) {
  const [checkingOut, setCheckingOut] = useState(false);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleCheckout = () => {
    if (items.length === 0) return;
    setCheckingOut(true);
    setTimeout(() => setCheckingOut(false), 2200);
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-[#2a1f30]/40 backdrop-blur-sm transition-opacity ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      <aside
        className={`glass-panel-strong fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col rounded-l-[2rem] transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/50 p-5">
          <h2 className="font-display text-xl text-[#3d2c45]">Your Bag ({items.length})</h2>
          <button
            onClick={onClose}
            className="glass-panel flex h-9 w-9 items-center justify-center rounded-full text-[#4a3550]"
            aria-label="Close cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-[#6b5a72]">
              <p className="text-4xl">🛍️</p>
              <p className="font-medium">Your bag is empty</p>
              <p className="text-sm">Add something beautiful.</p>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li key={item.key} className="glass-panel flex gap-3 rounded-2xl p-3">
                  <ModelPlaceholder
                    palette={item.palette}
                    seed={`cart-${item.id}`}
                    className="h-20 w-16 shrink-0 rounded-xl"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-sm text-[#3d2c45]">{item.name}</p>
                      <button
                        onClick={() => onRemove(item.key)}
                        className="text-xs text-[#a86b9c] hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-[#6b5a72]">
                      {item.size} · {item.color.name}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-full bg-white/50">
                        <button
                          onClick={() => onUpdateQty(item.key, item.qty - 1)}
                          className="flex h-7 w-7 items-center justify-center text-[#4a3550]"
                        >
                          −
                        </button>
                        <span className="w-5 text-center text-xs font-medium text-[#3d2c45]">{item.qty}</span>
                        <button
                          onClick={() => onUpdateQty(item.key, item.qty + 1)}
                          className="flex h-7 w-7 items-center justify-center text-[#4a3550]"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#3d2c45]">${item.price * item.qty}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-white/50 p-5">
          <div className="mb-3 flex items-center justify-between text-sm text-[#5b4a63]">
            <span>Subtotal</span>
            <span className="text-base font-semibold text-[#3d2c45]">${subtotal}</span>
          </div>
          <p className="mb-4 text-xs text-[#8a7a90]">Shipping & taxes calculated at checkout.</p>
          <button
            onClick={handleCheckout}
            disabled={items.length === 0}
            className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 ${
              checkingOut ? "bg-emerald-600" : "bg-[#3d2c45] hover:scale-[1.02]"
            }`}
          >
            {checkingOut ? "This is a front-end demo ✨" : "Checkout"}
          </button>
        </div>
      </aside>
    </>
  );
}

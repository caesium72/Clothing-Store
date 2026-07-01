import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { formatBDT } from "../../lib/currency";

const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

const STATUS_STYLES = {
  pending: "bg-amber-500/15 text-amber-600",
  confirmed: "bg-sky-500/15 text-sky-600",
  shipped: "bg-violet-500/15 text-violet-600",
  delivered: "bg-emerald-500/15 text-emerald-600",
  cancelled: "bg-red-500/15 text-red-600",
};

export default function OrdersList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    const { data, error: err } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });
    if (err) setError(err.message);
    else setOrders(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (order, status) => {
    setOrders((os) => os.map((o) => (o.id === order.id ? { ...o, status } : o)));
    await supabase.from("orders").update({ status }).eq("id", order.id);
  };

  return (
    <div>
      <h1 className="font-display text-2xl text-[color:var(--ink)]">Orders</h1>
      <p className="text-sm text-[color:var(--ink-muted)]">{orders.length} total · Cash on Delivery</p>

      {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
      {loading && <p className="mt-8 text-sm text-[color:var(--ink-muted)]">Loading…</p>}

      {!loading && orders.length === 0 && (
        <div className="glass-panel mt-6 rounded-2xl p-8 text-center text-sm text-[color:var(--ink-muted)]">
          No orders yet.
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4">
        {orders.map((order) => (
          <div key={order.id} className="glass-panel rounded-2xl p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-display text-lg text-[color:var(--ink)]">{order.customer_name}</p>
                <p className="text-sm text-[color:var(--ink-muted)]">{order.phone}</p>
                <p className="mt-1 max-w-md text-sm text-[color:var(--ink-muted)]">{order.address}</p>
                {order.note && <p className="mt-1 text-xs italic text-[color:var(--ink-faint)]">"{order.note}"</p>}
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-[color:var(--ink)]">{formatBDT(order.subtotal_bdt)}</p>
                <p className="text-xs uppercase tracking-wide text-[color:var(--ink-faint)]">{order.payment_method}</p>
                <p className="mt-1 text-xs text-[color:var(--ink-faint)]">
                  {new Date(order.created_at).toLocaleString("en-BD")}
                </p>
              </div>
            </div>

            <ul className="mt-3 flex flex-col gap-1 border-t border-white/10 pt-3 text-sm text-[color:var(--ink-soft)]">
              {order.items.map((item, i) => (
                <li key={i} className="flex justify-between gap-4">
                  <span>
                    {item.name} {item.size ? `(${item.size}${item.color ? `, ${item.color}` : ""})` : ""} × {item.qty}
                  </span>
                  <span>{formatBDT(item.price_bdt * item.qty)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center gap-2">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${STATUS_STYLES[order.status]}`}>
                {order.status}
              </span>
              <select
                value={order.status}
                onChange={(e) => updateStatus(order, e.target.value)}
                className="glass-input ml-auto rounded-lg px-3 py-1.5 text-xs focus:outline-none"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

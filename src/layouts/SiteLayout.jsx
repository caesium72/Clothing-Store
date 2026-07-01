import { useState } from "react";
import { Outlet } from "react-router-dom";
import BackgroundBlobs from "../components/BackgroundBlobs";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CartDrawer from "../components/CartDrawer";
import Toast from "../components/Toast";
import { useCart } from "../context/CartContext";

export default function SiteLayout() {
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [toastKey, setToastKey] = useState(0);
  const cart = useCart();

  const showToast = (message) => {
    setToast(message);
    setToastKey((k) => k + 1);
    setTimeout(() => setToast(null), 2400);
  };

  return (
    <div className="relative min-h-screen">
      <BackgroundBlobs />
      <Navbar cartCount={cart.count} onCartClick={() => setCartOpen(true)} />
      <main>
        <Outlet context={{ openCart: () => setCartOpen(true), showToast }} />
      </main>
      <Footer />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <Toast key={toastKey} message={toast} />
    </div>
  );
}

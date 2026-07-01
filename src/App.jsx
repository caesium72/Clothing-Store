import { useState } from "react";
import BackgroundBlobs from "./components/BackgroundBlobs";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [toast, setToast] = useState(null);
  const [toastKey, setToastKey] = useState(0);

  const showToast = (message) => {
    setToast(message);
    setToastKey((k) => k + 1);
    setTimeout(() => setToast(null), 2400);
  };

  const addToCart = (product, options) => {
    const key = `${product.id}-${options.size}-${options.color.name}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + options.qty } : i));
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          price: product.price,
          palette: product.palette,
          size: options.size,
          color: options.color,
          qty: options.qty,
        },
      ];
    });
    showToast(`${product.name} added to your bag`);
  };

  const quickAdd = (product) => {
    addToCart(product, { size: product.sizes[Math.floor(product.sizes.length / 2)], color: product.colors[0], qty: 1 });
  };

  const removeFromCart = (key) => setCartItems((prev) => prev.filter((i) => i.key !== key));

  const updateQty = (key, qty) => {
    if (qty < 1) return removeFromCart(key);
    setCartItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty } : i)));
  };

  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="relative min-h-screen">
      <BackgroundBlobs />
      <Navbar cartCount={cartCount} onCartClick={() => setCartOpen(true)} />
      <main>
        <Hero />
        <ProductGrid onView={setSelectedProduct} onQuickAdd={quickAdd} />
      </main>
      <Footer />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onUpdateQty={updateQty}
      />

      <Toast key={toastKey} message={toast} />
    </div>
  );
}

export default App;

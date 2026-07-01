import { useState } from "react";
import { useOutletContext, useSearchParams } from "react-router-dom";
import Hero from "../components/Hero";
import ProductGrid from "../components/ProductGrid";
import ProductModal from "../components/ProductModal";
import { useCart } from "../context/CartContext";

export default function Home() {
  const { showToast } = useOutletContext();
  const [searchParams] = useSearchParams();
  const search = searchParams.get("q") ?? "";
  const [selectedProduct, setSelectedProduct] = useState(null);
  const cart = useCart();

  const quickAdd = (product) => {
    addToCart(product, {
      size: product.sizes?.[Math.floor((product.sizes?.length ?? 1) / 2)] ?? null,
      color: product.colors?.[0] ?? null,
      qty: 1,
    });
  };

  function addToCart(product, options) {
    cart.addItem(product, options);
    showToast(`${product.name} added to your bag`);
  }

  return (
    <>
      <Hero />
      <ProductGrid search={search} onView={setSelectedProduct} onQuickAdd={quickAdd} />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}
    </>
  );
}

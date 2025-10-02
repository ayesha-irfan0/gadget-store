"use client"; // must be first line

import { gadgets, Gadget } from "../../data/gadgets";
import ProductCard from "../../components/ProductCard";
import { useCart } from "../../context/CartContext";

export default function ShopPage() {
  const { addToCart } = useCart();

  return (
    <main className="pt-24 max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-4xl font-bold mb-8 text-center">Shop All Gadgets</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {gadgets.map((gadget: Gadget) => (
          <ProductCard
            key={gadget.id}
            id={gadget.id}
            title={gadget.title}
            image={gadget.image}
            price={gadget.price}
            onAddToCart={() => addToCart(gadget)}
          />
        ))}
      </div>
    </main>
  );
}

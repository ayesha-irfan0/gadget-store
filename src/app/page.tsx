"use client"; // must be the very first line

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HomeSlider from "../components/Slider";
import ProductCard from "../components/ProductCard";
import { gadgets, Gadget } from "../data/gadgets";
import { useCart } from "../context/CartContext";

export default function HomePage() {
  const { addToCart } = useCart(); // now works

  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Slider */}
        <HomeSlider />

        {/* Shop Section */}
        <section className="max-w-7xl mx-auto px-4 py-20 bg-gray-100 rounded-t-3xl">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Shop Our Collection
          </h2>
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
        </section>
      </main>
      <Footer />
    </>
  );
}

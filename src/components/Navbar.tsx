"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="fixed top-0 w-full bg-white shadow z-50 px-4 py-3 flex justify-between items-center">
      <Link href="/">
        <h1 className="font-bold text-xl text-blue-600">GadgetStore</h1>
      </Link>
      <ul className="flex space-x-6">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/shop">Shop</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li>
        <li>
          <Link href="/contact">Contact</Link>
        </li>
        <li>
          <Link href="/cart">
            Cart ({cart.reduce((acc, item) => acc + item.quantity, 0)})
          </Link>
        </li>
      </ul>
    </nav>
  );
}

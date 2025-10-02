export interface Gadget {
  id: number;
  title: string;
  image: string;
  price: number;
  description: string;
  category: "Smartphone" | "Laptop" | "Accessory";
}

export const gadgets: Gadget[] = [
  {
    id: 1,
    title: "Smartphone X1",
    image: "/images/products/gadget1.jpg",
    price: 699,
    description: "Powerful smartphone with sleek design.",
    category: "Smartphone",
  },
  {
    id: 2,
    title: "Laptop Pro 15",
    image: "/images/products/gadget2.jpg",
    price: 1200,
    description: "High performance laptop for professionals.",
    category: "Laptop",
  },
  {
    id: 3,
    title: "Wireless Earbuds",
    image: "/images/products/gadget3.jpg",
    price: 120,
    description: "Compact earbuds with long battery life.",
    category: "Accessory",
  },
  {
    id: 4,
    title: "Smartwatch 3",
    image: "/images/products/gadget4.jpg",
    price: 199,
    description: "Smartwatch with fitness tracking.",
    category: "Accessory",
  },
  {
    id: 5,
    title: "Gaming Laptop 17",
    image: "/images/products/gadget5.jpg",
    price: 1500,
    description: "Ultimate gaming experience with RTX GPU.",
    category: "Laptop",
  },
  {
    id: 6,
    title: "Smartphone Z5",
    image: "/images/products/gadget6.jpg",
    price: 799,
    description: "Fast and stylish smartphone for daily use.",
    category: "Smartphone",
  },
];

"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

interface Product {
  id: number;
  name: string;
  description: string;
  benefits: string;
  price: number;
  imageUrl: string;
  stock: number;
}

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, items } = useCart();
  const [added, setAdded] = useState(false);

  const benefits: string[] = (() => {
    try {
      return JSON.parse(product.benefits);
    } catch {
      return [];
    }
  })();

  const inCart = items.find((i) => i.id === product.id);

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden group border border-gray-100">
      <div className="relative h-56 overflow-hidden bg-gray-50">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {inCart && (
          <div className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
            Dans le panier ×{inCart.quantity}
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-bold text-lg text-gray-800 mb-1">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
        <div className="flex flex-wrap gap-1 mb-4">
          {benefits.map((b) => (
            <span key={b} className="bg-green-50 text-green-700 text-xs px-2 py-1 rounded-full font-medium border border-green-100">
              ✓ {b}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-green-600">
            {product.price.toLocaleString("fr-FR")} <span className="text-sm font-medium text-gray-500">FCFA</span>
          </span>
          <button
            onClick={handleAdd}
            className={`px-4 py-2 rounded-full font-semibold text-sm transition-all ${
              added
                ? "bg-green-100 text-green-700"
                : "bg-green-600 hover:bg-green-700 text-white active:scale-95"
            }`}
          >
            {added ? "✓ Ajouté!" : "Ajouter au panier"}
          </button>
        </div>
      </div>
    </div>
  );
}

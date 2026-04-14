"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";

export default function FloatingCart() {
  const { count, total } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [bounce, setBounce] = useState(false);

  useEffect(() => {
    if (count > 0) {
      setBounce(true);
      const timer = setTimeout(() => setBounce(false), 600);
      return () => clearTimeout(timer);
    }
  }, [count]);

  if (count === 0) return null;

  return (
    <div className="fixed right-4 bottom-20 md:right-8 md:bottom-24 z-50">
      <div className="relative">
        {isOpen && (
          <div className="absolute bottom-full mb-3 right-0 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 w-64 animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="space-y-2">
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-gray-800">{count}</span> article{count > 1 ? "s" : ""} dans le panier
              </p>
              <p className="text-lg font-bold text-green-700">
                {total.toLocaleString()} CFA
              </p>
              <Link
                href="/panier"
                className="block w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl font-semibold text-center transition-colors transform hover:scale-[1.02] active:scale-[0.98]"
                onClick={() => setIsOpen(false)}
              >
                Voir le panier
              </Link>
            </div>
          </div>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`relative bg-green-600 hover:bg-green-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center w-16 h-16 ${bounce ? "animate-bounce" : ""} transform hover:scale-105 active:scale-95`}
          aria-label="Ouvrir le panier"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
            {count}
          </span>
        </button>
      </div>
    </div>
  );
}
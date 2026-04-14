"use client";

import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { LOGO_URL } from "@/lib/constants";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image src={LOGO_URL} alt="N'Koukouma" width={120} height={40} className="h-10 w-auto object-contain" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
            Accueil
          </Link>
          <Link href="/produits" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
            Nos Produits
          </Link>
          
          {user ? (
            <div className="flex items-center gap-3">
              {user.role === "admin" && (
                <Link href="/admin" className="text-orange-600 hover:text-orange-700 font-semibold transition-colors">
                  Dashboard
                </Link>
              )}
              <Link href="/mes-commandes" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Mes commandes
              </Link>
              <button
                onClick={handleLogout}
                className="text-gray-500 hover:text-red-500 font-medium transition-colors text-sm"
              >
                Déconnexion
              </button>
              <span className="text-green-700 font-semibold text-sm">
                {user.name.split(" ")[0]}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/connexion" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Connexion
              </Link>
              <Link
                href="/inscription"
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full font-semibold transition-colors text-sm"
              >
                S&apos;inscrire
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-md px-4 py-4 flex flex-col gap-4">
          <Link href="/" className="text-gray-700 font-medium" onClick={() => setMenuOpen(false)}>Accueil</Link>
          <Link href="/produits" className="text-gray-700 font-medium" onClick={() => setMenuOpen(false)}>Nos Produits</Link>
          {user ? (
            <>
              {user.role === "admin" && (
                <Link href="/admin" className="text-orange-600 font-semibold" onClick={() => setMenuOpen(false)}>Dashboard Admin</Link>
              )}
              <Link href="/mes-commandes" className="text-gray-700 font-medium" onClick={() => setMenuOpen(false)}>Mes commandes</Link>
              <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="text-red-500 font-medium text-left">
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link href="/connexion" className="text-gray-700 font-medium" onClick={() => setMenuOpen(false)}>Connexion</Link>
              <Link href="/inscription" className="bg-green-600 text-white px-4 py-2 rounded-full font-semibold text-center" onClick={() => setMenuOpen(false)}>
                S&apos;inscrire
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

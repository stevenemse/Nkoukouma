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
  const [profileOpen, setProfileOpen] = useState(false);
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
            <div className="flex items-center gap-4 relative">
              {user.role === "admin" && (
                <Link href="/admin" className="text-orange-600 hover:text-orange-700 font-semibold transition-colors">
                  Dashboard
                </Link>
              )}
              <Link href="/mes-commandes" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Mes commandes
              </Link>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 hover:bg-gray-100 rounded-full p-1 transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center text-white font-bold shadow-md hover:shadow-lg transition-all">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </button>

              {profileOpen && (
                <div className="absolute top-full right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 w-56 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                  <div className="px-4 py-3 border-b border-gray-100 mb-1">
                    <p className="font-semibold text-gray-800">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                  <Link href="/profil" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors" onClick={() => setProfileOpen(false)}>
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Mon profil
                  </Link>
                  <button onClick={() => { handleLogout(); setProfileOpen(false); }} className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-red-600 hover:bg-red-50 transition-colors text-left">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Déconnexion
                  </button>
                </div>
              )}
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

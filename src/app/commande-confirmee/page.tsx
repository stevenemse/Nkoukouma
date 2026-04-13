"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ConfirmContent() {
  const params = useSearchParams();
  const orderId = params.get("orderId");

  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <div className="text-7xl mb-6">🎉</div>
      <h1 className="text-3xl font-extrabold text-green-700 mb-3">Commande envoyée !</h1>
      {orderId && (
        <p className="text-gray-500 mb-2">
          Commande N°<span className="font-bold text-gray-700">{orderId}</span>
        </p>
      )}
      <p className="text-gray-600 mb-6 leading-relaxed">
        Votre commande a été enregistrée et un message a été ouvert sur WhatsApp.
        Notre équipe va confirmer votre commande et vous recontacter très prochainement.
      </p>
      <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-8 text-left">
        <h3 className="font-bold text-green-800 mb-2">Prochaines étapes :</h3>
        <ul className="text-sm text-green-700 space-y-1">
          <li>✅ Confirmez votre commande sur WhatsApp</li>
          <li>📦 Nous préparons votre colis</li>
          <li>🚚 Livraison à votre adresse</li>
        </ul>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/mes-commandes" className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-bold transition-all">
          Mes commandes
        </Link>
        <Link href="/produits" className="border-2 border-green-600 text-green-600 hover:bg-green-50 px-6 py-3 rounded-full font-semibold transition-all">
          Continuer les achats
        </Link>
      </div>
    </div>
  );
}

export default function CommandeConfirmeePage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-gray-400">Chargement...</div>}>
      <ConfirmContent />
    </Suspense>
  );
}

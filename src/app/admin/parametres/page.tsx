"use client";

import { useEffect, useState } from "react";

interface Settings {
  whatsapp_number: string;
  shop_name: string;
  shop_tagline: string;
  delivery_fee: string;
  shop_address: string;
}

export default function AdminParametresPage() {
  const [settings, setSettings] = useState<Settings>({
    whatsapp_number: "",
    shop_name: "",
    shop_tagline: "",
    delivery_fee: "0",
    shop_address: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((data) => {
        if (data && typeof data === "object") setSettings((prev) => ({ ...prev, ...data }));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const save = async () => {
    setSaving(true);
    await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (loading) return <div className="text-center py-20 text-gray-400">Chargement...</div>;

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-gray-800 mb-6">Paramètres</h1>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 max-w-xl space-y-5">
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">Nom de la boutique</label>
          <input
            type="text"
            value={settings.shop_name}
            onChange={(e) => setSettings({ ...settings, shop_name: e.target.value })}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">Slogan</label>
          <input
            type="text"
            value={settings.shop_tagline}
            onChange={(e) => setSettings({ ...settings, shop_tagline: e.target.value })}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Numéro WhatsApp
            <span className="text-gray-400 font-normal ml-1">(format: 237XXXXXXXXX)</span>
          </label>
          <div className="flex">
            <span className="bg-gray-100 border border-r-0 border-gray-200 rounded-l-xl px-3 py-2.5 text-sm text-gray-500">+</span>
            <input
              type="text"
              value={settings.whatsapp_number}
              onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
              placeholder="237699999999"
              className="flex-1 border border-gray-200 rounded-r-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Ce numéro recevra les commandes via WhatsApp.
          </p>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">Adresse de la boutique</label>
          <input
            type="text"
            value={settings.shop_address}
            onChange={(e) => setSettings({ ...settings, shop_address: e.target.value })}
            placeholder="Yaoundé, Cameroun"
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">Frais de livraison (FCFA)</label>
          <input
            type="number"
            value={settings.delivery_fee}
            onChange={(e) => setSettings({ ...settings, delivery_fee: e.target.value })}
            placeholder="0"
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <p className="text-xs text-gray-400 mt-1">Saisissez 0 pour la livraison gratuite.</p>
        </div>

        <button
          onClick={save}
          disabled={saving}
          className={`w-full py-3 rounded-full font-bold transition-all ${
            saved
              ? "bg-green-100 text-green-700"
              : "bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white"
          }`}
        >
          {saving ? "Enregistrement..." : saved ? "✓ Sauvegardé !" : "Sauvegarder les paramètres"}
        </button>
      </div>

      {/* Admin credentials info */}
      <div className="mt-8 bg-orange-50 border border-orange-200 rounded-2xl p-5 max-w-xl">
        <h3 className="font-bold text-orange-800 mb-2">Accès Admin par défaut</h3>
        <p className="text-sm text-orange-700">Email: <code className="bg-orange-100 px-1 rounded">admin@nkoukouma.cm</code></p>
        <p className="text-sm text-orange-700 mt-1">Mot de passe: <code className="bg-orange-100 px-1 rounded">admin123</code></p>
        <p className="text-xs text-orange-500 mt-2">⚠️ Pensez à changer le mot de passe en production.</p>
      </div>
    </div>
  );
}

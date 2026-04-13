"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  benefits: string;
  price: number;
  imageUrl: string;
  stock: number;
  active: boolean;
}

const emptyForm = {
  name: "",
  slug: "",
  description: "",
  benefits: "",
  price: 3500,
  imageUrl: "",
  stock: 100,
  active: true,
};

export default function AdminProduitsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<"create" | "edit" | null>(null);
  const [form, setForm] = useState({ ...emptyForm, benefits: "" });
  const [editId, setEditId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = () => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => { setProducts(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setForm({ ...emptyForm, benefits: "" });
    setEditId(null);
    setError("");
    setModal("create");
  };

  const openEdit = (p: Product) => {
    const benefits: string[] = (() => { try { return JSON.parse(p.benefits); } catch { return []; } })();
    setForm({
      name: p.name,
      slug: p.slug,
      description: p.description,
      benefits: benefits.join(", "),
      price: p.price,
      imageUrl: p.imageUrl,
      stock: p.stock,
      active: p.active,
    });
    setEditId(p.id);
    setError("");
    setModal("edit");
  };

  const save = async () => {
    setError("");
    if (!form.name || !form.slug || !form.imageUrl) {
      setError("Nom, slug et image requis.");
      return;
    }
    setSaving(true);
    const payload = {
      ...form,
      benefits: form.benefits.split(",").map((b) => b.trim()).filter(Boolean),
      price: Number(form.price),
      stock: Number(form.stock),
    };

    const url = modal === "edit" && editId ? `/api/products/${editId}` : "/api/products";
    const method = modal === "edit" ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setSaving(false);
    if (!res.ok) {
      const d = await res.json();
      setError(d.error || "Erreur.");
      return;
    }
    setModal(null);
    load();
  };

  const toggleActive = async (product: Product) => {
    await fetch(`/api/products/${product.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...product, benefits: product.benefits, active: !product.active }),
    });
    load();
  };

  if (loading) return <div className="text-center py-20 text-gray-400">Chargement...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-extrabold text-gray-800">Produits</h1>
        <button
          onClick={openCreate}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full font-bold text-sm transition-all"
        >
          + Ajouter
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map((product) => {
          const benefits: string[] = (() => { try { return JSON.parse(product.benefits); } catch { return []; } })();
          return (
            <div key={product.id} className={`bg-white rounded-2xl shadow-sm border overflow-hidden ${!product.active ? "opacity-60" : ""}`}>
              <div className="relative h-44 bg-gray-50">
                <Image src={product.imageUrl} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                {!product.active && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">Inactif</span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-800 mb-1">{product.name}</h3>
                <p className="text-green-600 font-bold mb-2">{product.price.toLocaleString("fr-FR")} FCFA</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {benefits.map((b) => (
                    <span key={b} className="bg-green-50 text-green-700 text-xs px-2 py-0.5 rounded-full">{b}</span>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mb-3">Stock: {product.stock}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(product)}
                    className="flex-1 text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold py-1.5 rounded-full transition-colors"
                  >
                    Modifier
                  </button>
                  <button
                    onClick={() => toggleActive(product)}
                    className={`flex-1 text-xs font-semibold py-1.5 rounded-full transition-colors ${
                      product.active
                        ? "bg-red-50 hover:bg-red-100 text-red-600"
                        : "bg-green-50 hover:bg-green-100 text-green-600"
                    }`}
                  >
                    {product.active ? "Désactiver" : "Activer"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 my-4">
            <div className="flex justify-between items-center mb-5">
              <h2 className="font-bold text-lg text-gray-800">{modal === "create" ? "Nouveau produit" : "Modifier le produit"}</h2>
              <button onClick={() => setModal(null)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Nom *</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Slug (URL) *</label>
                <input type="text" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="savon-beurre-de-cacao"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Bienfaits (séparés par virgule)</label>
                <input type="text" value={form.benefits} onChange={(e) => setForm({ ...form, benefits: e.target.value })}
                  placeholder="Hydratant, Anti-âge, Purifiant"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Prix (FCFA)</label>
                  <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Stock</label>
                  <input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">URL Image *</label>
                <input type="url" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
              {modal === "edit" && (
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="active" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })}
                    className="rounded" />
                  <label htmlFor="active" className="text-sm font-medium text-gray-700">Produit actif</label>
                </div>
              )}
            </div>

            {error && <p className="text-red-500 text-sm mt-3">{error}</p>}

            <div className="flex gap-3 mt-5">
              <button onClick={() => setModal(null)} className="flex-1 border border-gray-200 text-gray-600 py-2 rounded-full font-semibold hover:bg-gray-50">
                Annuler
              </button>
              <button onClick={save} disabled={saving} className="flex-1 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white py-2 rounded-full font-bold transition-all">
                {saving ? "Enregistrement..." : "Sauvegarder"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from "@/lib/constants";

interface Order {
  id: number;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  items: string;
  totalAmount: number;
  status: string;
  notes: string | null;
  createdAt: string | number;
}

const ALL_STATUSES = ["pending", "confirmed", "shipping", "delivered", "cancelled"];

export default function AdminCommandesPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Order | null>(null);
  const [newStatus, setNewStatus] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const load = () => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((data) => { setOrders(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  const openOrder = (order: Order) => {
    setSelected(order);
    setNewStatus(order.status);
    setNotes(order.notes || "");
  };

  const saveStatus = async () => {
    if (!selected) return;
    setSaving(true);
    await fetch(`/api/orders/${selected.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus, notes }),
    });
    setSaving(false);
    setSelected(null);
    load();
  };

  const deleteOrder = async () => {
    if (!selected) return;
    if (!confirm("Êtes-vous sûr de vouloir supprimer cette commande ?")) return;
    
    setDeleting(true);
    const res = await fetch(`/api/orders/${selected.id}`, { method: "DELETE" });
    const data = await res.json();
    setDeleting(false);
    
    if (res.ok) {
      setSelected(null);
      load();
    } else {
      alert(data.error || "Impossible de supprimer");
    }
  };

  if (loading) return <div className="text-center py-20 text-gray-400">Chargement...</div>;

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-gray-800 mb-6">Commandes</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${filter === "all" ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
        >
          Toutes ({orders.length})
        </button>
        {ALL_STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${filter === s ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
          >
            {ORDER_STATUS_LABELS[s]} ({orders.filter((o) => o.status === s).length})
          </button>
        ))}
      </div>

      {/* Orders table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {filtered.length === 0 ? (
          <p className="text-center py-12 text-gray-400">Aucune commande dans cette catégorie.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-3 text-left">N°</th>
                  <th className="px-4 py-3 text-left">Client</th>
                  <th className="px-4 py-3 text-left">Téléphone</th>
                  <th className="px-4 py-3 text-left">Total</th>
                  <th className="px-4 py-3 text-left">Statut</th>
                  <th className="px-4 py-3 text-left">Date</th>
                  <th className="px-4 py-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-semibold text-gray-700">#{order.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{order.customerName}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{order.customerPhone}</td>
                    <td className="px-4 py-3 font-bold text-green-600 text-sm">{order.totalAmount.toLocaleString("fr-FR")} FCFA</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${ORDER_STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"}`}>
                        {ORDER_STATUS_LABELS[order.status] || order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-400">
                      {order.createdAt ? new Date(typeof order.createdAt === "number" ? order.createdAt * 1000 : order.createdAt).toLocaleDateString("fr-FR") : ""}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => openOrder(order)}
                        className="text-xs bg-green-100 hover:bg-green-200 text-green-700 font-semibold px-3 py-1 rounded-full transition-colors"
                      >
                        Gérer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-lg text-gray-800">Commande N°{selected.id}</h2>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-3 mb-5">
              <div className="text-sm text-gray-600">
                <span className="font-medium">Client:</span> {selected.customerName}
              </div>
              <div className="text-sm text-gray-600">
                <span className="font-medium">Téléphone:</span> {selected.customerPhone}
              </div>
              <div className="text-sm text-gray-600">
                <span className="font-medium">Adresse:</span> {selected.deliveryAddress}
              </div>
              <div className="text-sm text-gray-600">
                <span className="font-medium">Articles:</span>
                <ul className="mt-1 pl-4 space-y-1">
                  {(() => {
                    try {
                      return JSON.parse(selected.items).map((item: { name: string; quantity: number; price: number }, i: number) => (
                        <li key={i}>• {item.name} × {item.quantity} = {(item.price * item.quantity).toLocaleString("fr-FR")} FCFA</li>
                      ));
                    } catch {
                      return null;
                    }
                  })()}
                </ul>
              </div>
              <div className="text-sm font-bold text-green-600">
                Total: {selected.totalAmount.toLocaleString("fr-FR")} FCFA
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Statut</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  {ALL_STATUSES.map((s) => (
                    <option key={s} value={s}>{ORDER_STATUS_LABELS[s]}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Notes internes</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="Notes optionnelles..."
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-5">
              {(selected.status === "pending" || selected.status === "cancelled") && (
                <button
                  onClick={deleteOrder}
                  disabled={deleting}
                  className="flex-1 bg-red-500 hover:bg-red-600 disabled:opacity-60 text-white py-2 rounded-full font-bold transition-all"
                >
                  {deleting ? "Suppression..." : "Supprimer"}
                </button>
              )}
              <button
                onClick={() => setSelected(null)}
                className="flex-1 border border-gray-200 text-gray-600 py-2 rounded-full font-semibold hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={saveStatus}
                disabled={saving}
                className="flex-1 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white py-2 rounded-full font-bold transition-all"
              >
                {saving ? "Enregistrement..." : "Sauvegarder"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

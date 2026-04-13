"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from "@/lib/constants";

interface Stats {
  orders: number;
  pending: number;
  confirmed: number;
  shipping: number;
  delivered: number;
  revenue: number;
  users: number;
}

interface RecentOrder {
  id: number;
  customerName: string;
  totalAmount: number;
  status: string;
  createdAt: string | number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recent, setRecent] = useState<RecentOrder[]>([]);

  useEffect(() => {
    Promise.all([
      fetch("/api/orders").then((r) => r.json()),
      fetch("/api/admin/users").then((r) => r.json()),
    ]).then(([orders, users]) => {
      const ordersArr = Array.isArray(orders) ? orders : [];
      const usersArr = Array.isArray(users) ? users : [];

      setStats({
        orders: ordersArr.length,
        pending: ordersArr.filter((o: RecentOrder) => o.status === "pending").length,
        confirmed: ordersArr.filter((o: RecentOrder) => o.status === "confirmed").length,
        shipping: ordersArr.filter((o: RecentOrder) => o.status === "shipping").length,
        delivered: ordersArr.filter((o: RecentOrder) => o.status === "delivered").length,
        revenue: ordersArr
          .filter((o: { status: string; totalAmount: number }) => o.status === "delivered")
          .reduce((sum: number, o: { totalAmount: number }) => sum + o.totalAmount, 0),
        users: usersArr.filter((u: { role: string }) => u.role === "client").length,
      });
      setRecent(ordersArr.slice(0, 5));
    });
  }, []);

  const statCards = stats
    ? [
        { label: "Total Commandes", value: stats.orders, color: "bg-blue-50 text-blue-700", icon: "📦" },
        { label: "En attente", value: stats.pending, color: "bg-yellow-50 text-yellow-700", icon: "⏳" },
        { label: "En livraison", value: stats.shipping, color: "bg-purple-50 text-purple-700", icon: "🚚" },
        { label: "Livrées", value: stats.delivered, color: "bg-green-50 text-green-700", icon: "✅" },
        { label: "Clients", value: stats.users, color: "bg-orange-50 text-orange-700", icon: "👥" },
        {
          label: "Revenus (livré)",
          value: `${stats.revenue.toLocaleString("fr-FR")} FCFA`,
          color: "bg-emerald-50 text-emerald-700",
          icon: "💰",
        },
      ]
    : [];

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-gray-800 mb-6">Tableau de bord</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {statCards.map((card) => (
          <div key={card.label} className={`rounded-2xl p-5 ${card.color}`}>
            <div className="text-3xl mb-2">{card.icon}</div>
            <p className="text-2xl font-extrabold">{card.value}</p>
            <p className="text-sm font-medium opacity-80">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-lg text-gray-800">Commandes récentes</h2>
          <Link href="/admin/commandes" className="text-sm text-green-600 hover:underline font-medium">
            Voir toutes →
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-6">Aucune commande pour le moment.</p>
        ) : (
          <div className="space-y-3">
            {recent.map((order) => (
              <div key={order.id} className="flex items-center justify-between gap-4 py-2 border-b last:border-0">
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Commande N°{order.id}</p>
                  <p className="text-xs text-gray-400">{order.customerName}</p>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${ORDER_STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"}`}>
                  {ORDER_STATUS_LABELS[order.status] || order.status}
                </span>
                <span className="font-bold text-green-600 text-sm shrink-0">
                  {order.totalAmount.toLocaleString("fr-FR")} FCFA
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

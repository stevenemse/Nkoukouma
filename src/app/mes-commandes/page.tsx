"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from "@/lib/constants";

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: number;
  items: string;
  totalAmount: number;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  status: string;
  createdAt: string | number;
}

export default function MesCommandesPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/connexion?redirect=/mes-commandes");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      fetch("/api/orders")
        .then((r) => r.json())
        .then((data) => { setOrders(Array.isArray(data) ? data : []); setFetching(false); })
        .catch(() => setFetching(false));
    }
  }, [user]);

  if (loading || fetching) {
    return <div className="text-center py-20 text-gray-400">Chargement...</div>;
  }

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-8">Mes Commandes</h1>

      {orders.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📦</div>
          <p className="text-gray-500 text-lg mb-6">Vous n&apos;avez pas encore de commande.</p>
          <a href="/produits" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-bold transition-all inline-block">
            Commander maintenant
          </a>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const items: OrderItem[] = (() => { try { return JSON.parse(order.items); } catch { return []; } })();
            return (
              <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <p className="font-bold text-gray-800">Commande N°{order.id}</p>
                    <p className="text-xs text-gray-400">
                      {order.createdAt ? new Date(typeof order.createdAt === "number" ? order.createdAt * 1000 : order.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : ""}
                    </p>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${ORDER_STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"}`}>
                    {ORDER_STATUS_LABELS[order.status] || order.status}
                  </span>
                </div>

                <div className="border-t pt-3 space-y-1">
                  {items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm text-gray-600">
                      <span>{item.name} × {item.quantity}</span>
                      <span>{(item.price * item.quantity).toLocaleString("fr-FR")} FCFA</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t">
                  <div className="text-xs text-gray-500">
                    <span className="block">📍 {order.deliveryAddress}</span>
                    <span className="block">📞 {order.customerPhone}</span>
                  </div>
                  <span className="font-bold text-green-600 text-lg">
                    {order.totalAmount.toLocaleString("fr-FR")} FCFA
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

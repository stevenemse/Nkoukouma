import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { orders, settings } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
    }

    if (session.role === "admin") {
      const allOrders = await db.select().from(orders).orderBy(desc(orders.createdAt));
      return NextResponse.json(allOrders);
    } else {
      const userOrders = await db
        .select()
        .from(orders)
        .where(eq(orders.userId, session.id))
        .orderBy(desc(orders.createdAt));
      return NextResponse.json(userOrders);
    }
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Connexion requise." }, { status: 401 });
    }

    const body = await req.json();
    const { items, customerName, customerPhone, deliveryAddress } = body;

    if (!items || !customerName || !customerPhone || !deliveryAddress) {
      return NextResponse.json({ error: "Informations incomplètes." }, { status: 400 });
    }

    const totalAmount = items.reduce(
      (sum: number, item: { price: number; quantity: number }) => sum + item.price * item.quantity,
      0
    );

    const [order] = await db
      .insert(orders)
      .values({
        userId: session.id,
        items: JSON.stringify(items),
        totalAmount,
        customerName,
        customerPhone,
        deliveryAddress,
        status: "pending",
      })
      .returning();

    // Get whatsapp number from settings
    const [whatsappSetting] = await db
      .select()
      .from(settings)
      .where(eq(settings.key, "whatsapp_number"));
    const whatsappNumber = whatsappSetting?.value.replace(/\D/g, "") || "237686033789";

    // Build WhatsApp message
    const itemsText = items
      .map((item: { name: string; quantity: number; price: number }) =>
        `• ${item.name} x${item.quantity} = ${(item.price * item.quantity).toLocaleString("fr-FR")} FCFA`
      )
      .join("\n");

    const message = encodeURIComponent(
      `🛒 *Nouvelle commande N°${order.id}*\n\n` +
        `👤 *Client:* ${customerName}\n` +
        `📞 *Téléphone:* ${customerPhone}\n` +
        `📍 *Adresse:* ${deliveryAddress}\n\n` +
        `📦 *Articles:*\n${itemsText}\n\n` +
        `💰 *Total:* ${totalAmount.toLocaleString("fr-FR")} FCFA\n\n` +
        `✅ Merci de confirmer cette commande!`
    );

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

    return NextResponse.json({ order, whatsappUrl });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

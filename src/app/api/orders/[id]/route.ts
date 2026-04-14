import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });

    const { id } = await params;
    const [order] = await db.select().from(orders).where(eq(orders.id, parseInt(id)));
    if (!order) return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });

    if (session.role !== "admin" && order.userId !== session.id) {
      return NextResponse.json({ error: "Non autorisé." }, { status: 403 });
    }

    return NextResponse.json(order);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ error: "Non autorisé." }, { status: 403 });
    }

    const { id } = await params;
    const { status, notes } = await req.json();

    const [updated] = await db
      .update(orders)
      .set({ status, notes, updatedAt: new Date() })
      .where(eq(orders.id, parseInt(id)))
      .returning();

    return NextResponse.json(updated);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });

    const { id } = await params;
    const [order] = await db.select().from(orders).where(eq(orders.id, parseInt(id)));
    if (!order) return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });

    // Users can only delete their own pending/cancelled orders
    // Admins can delete any pending/cancelled order
    if (session.role !== "admin") {
      if (order.userId !== session.id) {
        return NextResponse.json({ error: "Non autorisé." }, { status: 403 });
      }
      if (order.status !== "pending" && order.status !== "cancelled") {
        return NextResponse.json({ error: "Impossible de supprimer cette commande." }, { status: 400 });
      }
    } else {
      // Admin can only delete pending or cancelled orders
      if (order.status !== "pending" && order.status !== "cancelled") {
        return NextResponse.json({ error: "Impossible de supprimer cette commande." }, { status: 400 });
      }
    }

    await db.delete(orders).where(eq(orders.id, parseInt(id)));

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

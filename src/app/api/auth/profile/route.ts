import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function PUT(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
    }

    const { name, phone, address } = await req.json();

    const [updated] = await db
      .update(users)
      .set({ 
        name: name || undefined,
        phone: phone || null,
        address: address || null,
      })
      .where(eq(users.id, session.id))
      .returning({ id: users.id, name: users.name, email: users.email, phone: users.phone, address: users.address, role: users.role });

    return NextResponse.json({ user: updated });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
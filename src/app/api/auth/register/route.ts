import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { hashPassword, createSession, setSessionCookie } from "@/lib/auth";
import { eq } from "drizzle-orm";
import { seedDatabase } from "@/lib/seed";

export async function POST(req: NextRequest) {
  try {
    await seedDatabase();
    const { name, email, phone, address, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Nom, email et mot de passe requis." }, { status: 400 });
    }

    const existing = await db.select().from(users).where(eq(users.email, email));
    if (existing.length > 0) {
      return NextResponse.json({ error: "Un compte avec cet email existe déjà." }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);
    const [user] = await db
      .insert(users)
      .values({ name, email, phone: phone || null, address: address || null, passwordHash, role: "client" })
      .returning({ id: users.id, name: users.name, email: users.email, role: users.role });

    const token = await createSession({ id: user.id, name: user.name, email: user.email, role: user.role as "client" | "admin" });
    await setSessionCookie(token);

    return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

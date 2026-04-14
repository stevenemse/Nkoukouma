import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { createSession, setSessionCookie } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const { email, name, googleUid } = await req.json();

    if (!email || !googleUid) {
      return NextResponse.json({ error: "Email et ID Google requis." }, { status: 400 });
    }

    const existing = await db.select().from(users).where(eq(users.email, email));

    let user;
    if (existing.length > 0) {
      user = existing[0];
      if (!user.googleUid) {
        await db.update(users).set({ googleUid }).where(eq(users.id, user.id));
      }
    } else {
      const [newUser] = await db
        .insert(users)
        .values({ name, email, googleUid, role: "client" })
        .returning({ id: users.id, name: users.name, email: users.email, role: users.role });
      user = newUser;
    }

    const token = await createSession({ id: user.id, name: user.name, email: user.email, role: user.role as "client" | "admin" });
    await setSessionCookie(token);

    return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
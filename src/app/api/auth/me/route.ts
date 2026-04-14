import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ user: null });
  }

  // Get additional user info from database
  const [user] = await db.select().from(users).where(eq(users.id, session.id));
  
  return NextResponse.json({ 
    user: {
      ...session,
      phone: user?.phone || null,
      address: user?.address || null,
    } 
  });
}

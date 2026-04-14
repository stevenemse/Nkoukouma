import { db } from "@/db";
import { products, users, settings } from "@/db/schema";
import { hashPassword } from "@/lib/auth";
import { PRODUCTS_DATA } from "@/lib/constants";
import { eq } from "drizzle-orm";

export async function seedDatabase() {
  // Seed products if none exist
  const existingProducts = await db.select().from(products);
  if (existingProducts.length === 0) {
    await db.insert(products).values(PRODUCTS_DATA);
  }

  // Seed admin user if not exists
  const adminEmail = "admin@nkoukouma.cm";
  const existingAdmin = await db.select().from(users).where(eq(users.email, adminEmail));
  if (existingAdmin.length === 0) {
    const passwordHash = await hashPassword("admin123");
    await db.insert(users).values({
      name: "Admin N'Koukouma",
      email: adminEmail,
      phone: "+237600000000",
      passwordHash,
      role: "admin",
    });
  }

  // Seed default settings
  const defaultSettings = [
    { key: "whatsapp_number", value: "+237686033789" },
    { key: "shop_name", value: "N'Koukouma" },
    { key: "shop_tagline", value: "Le Roi des Savons Naturels" },
    { key: "delivery_fee", value: "0" },
    { key: "shop_address", value: "Douala, Cameroun" },
  ];

  for (const s of defaultSettings) {
    const existing = await db.select().from(settings).where(eq(settings.key, s.key));
    if (existing.length === 0) {
      await db.insert(settings).values(s);
    }
  }
}

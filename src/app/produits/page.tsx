import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import ProductCard from "@/components/ProductCard";

export const metadata = { title: "Nos Produits — N'Koukouma" };

export default async function ProduitsPage() {
  const allProducts = await db.select().from(products).where(eq(products.active, true));

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Gamme complète</span>
        <h1 className="text-4xl font-extrabold text-gray-800 mt-2 mb-3">Nos Savons Naturels</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Découvrez notre gamme de savons dermatologiques artisanaux, tous fabriqués au Cameroun
          à partir d&apos;ingrédients naturels soigneusement sélectionnés.
        </p>
      </div>

      {/* Trust badges */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {[
          { label: "Sans conservateurs", icon: "✓" },
          { label: "100% Naturel", icon: "🌿" },
          { label: "Artisanal", icon: "🏺" },
          { label: "99,99% anti-bactérien", icon: "🛡️" },
          { label: "Livraison à domicile", icon: "🚚" },
        ].map((b) => (
          <span key={b.label} className="flex items-center gap-1 bg-green-50 border border-green-200 text-green-700 text-sm px-3 py-1 rounded-full font-medium">
            <span>{b.icon}</span> {b.label}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {allProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {allProducts.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <div className="text-6xl mb-4">🧼</div>
          <p className="text-lg">Aucun produit disponible pour le moment.</p>
        </div>
      )}
    </div>
  );
}

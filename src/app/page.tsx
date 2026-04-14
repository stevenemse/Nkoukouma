import Link from "next/link";
import Image from "next/image";
import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import ProductCard from "@/components/ProductCard";
import { seedDatabase } from "@/lib/seed";
import { LOGO_URL } from "@/lib/constants";

export default async function HomePage() {
  await seedDatabase();
  const allProducts = await db.select().from(products).where(eq(products.active, true));

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-white/20 blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-white/10 blur-3xl animate-pulse delay-200" />
        </div>
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 flex flex-col md:flex-row items-center gap-10 relative z-10">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-block bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide animate-fade-in">
              100% Naturel · Artisanal · Dermatologique
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
              Le Roi des<br />
              <span className="text-orange-400 animate-fade-in-up delay-100">Savons Naturels</span>
            </h1>
            <p className="text-green-100 text-lg mb-2 animate-fade-in-up delay-200">
              Fabriqués artisanalement au Cameroun, sans conservateurs artificiels.
            </p>
            <p className="text-green-200 text-base mb-8 animate-fade-in-up delay-300">
              Élimine <span className="font-bold text-white">99,99% des bactéries</span> tout en prenant soin de votre peau.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-fade-in-up delay-400">
              <Link
                href="/produits"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl active:scale-95 hover:-translate-y-1"
              >
                Commander maintenant
              </Link>
              <Link
                href="/produits"
                className="border-2 border-white/60 hover:border-white text-white px-8 py-3 rounded-full font-semibold text-lg transition-all hover:bg-white/10 hover:scale-105"
              >
                Nos produits
              </Link>
            </div>
          </div>
          <div className="flex-1 flex justify-center animate-fade-in-up delay-200">
            <Image
              src={LOGO_URL}
              alt="N'Koukouma Savon Dermatologique"
              width={340}
              height={340}
              className="w-64 md:w-80 object-contain drop-shadow-2xl bg-white/10 rounded-3xl p-4"
              priority
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-white py-14">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: "🌿", title: "100% Naturel", desc: "Ingrédients naturels, sans additifs chimiques" },
              { icon: "🏺", title: "Artisanal", desc: "Fabriqué à la main selon des méthodes traditionnelles" },
              { icon: "🔬", title: "Dermatologique", desc: "Testé et approuvé pour toutes les peaux" },
              { icon: "🛡️", title: "99,99% Bactéries", desc: "Protection maximale au quotidien" },
            ].map((v, i) => (
              <div key={v.title} className="p-5 rounded-2xl bg-green-50 hover:bg-green-100 transition-all duration-300 hover:scale-105 hover:shadow-lg hover-lift">
                <div className="text-4xl mb-3 animate-bounce-gentle" style={{ animationDelay: `${i * 100}ms` }}>{v.icon}</div>
                <h3 className="font-bold text-gray-800 mb-1">{v.title}</h3>
                <p className="text-gray-500 text-xs">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Notre Gamme</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mt-2 mb-3">
              Nos Savons Phares
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Chaque savon est formulé avec soin à partir d&apos;ingrédients naturels sélectionnés pour leurs bienfaits dermatologiques.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/produits"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-bold transition-all shadow-md hover:shadow-lg inline-block"
            >
              Voir tous les produits
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">Simple & Rapide</span>
            <h2 className="text-3xl font-extrabold text-gray-800 mt-2">Comment commander ?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", icon: "🛒", title: "Choisissez", desc: "Parcourez nos savons naturels et ajoutez votre choix au panier" },
              { step: "2", icon: "📝", title: "Renseignez", desc: "Indiquez votre nom, téléphone et adresse de livraison" },
              { step: "3", icon: "💬", title: "WhatsApp", desc: "Confirmez votre commande directement via WhatsApp" },
              { step: "4", icon: "🚚", title: "Livraison", desc: "Recevez votre commande à domicile" },
            ].map((s, i) => (
              <div key={s.step} className="text-center relative hover-lift">
                <div className="w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-3 shadow-md animate-float" style={{ animationDelay: `${i * 200}ms` }}>
                  {s.step}
                </div>
                <div className="text-3xl mb-2 animate-bounce-gentle" style={{ animationDelay: `${i * 150}ms` }}>{s.icon}</div>
                <h4 className="font-bold text-gray-800 mb-1">{s.title}</h4>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-14 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="text-5xl mb-4">💬</div>
          <h2 className="text-3xl font-extrabold mb-3">Besoin d&apos;aide ?</h2>
          <p className="text-green-100 mb-6">
            Notre équipe est disponible sur WhatsApp pour répondre à toutes vos questions et vous accompagner dans votre commande.
          </p>
          <a
            href="https://wa.me/237686033789"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-green-700 hover:bg-green-50 font-bold px-8 py-3 rounded-full inline-flex items-center gap-2 transition-all shadow-lg"
          >
            <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Nous contacter sur WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}

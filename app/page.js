import Link from "next/link";
import LogementList from "./components/LogementList";

export default function HomePage() {
  return (
    <div>

      {/* HERO */}
      <section className="relative h-[80vh] flex flex-col justify-center items-center text-center text-white">

        {/* BACKGROUND IMAGE */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/banner.jpg')" }}
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* CONTENT */}
        <div className="relative z-10 px-4">

          <h1 className="text-5xl font-bold mb-4">
            Trouvez votre logement idéal en Tunisie
          </h1>

          <p className="text-lg mb-8 text-gray-200">
            Villas, appartements et studios au meilleur prix
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">

            <Link
              href="/logements"
              className="bg-emerald-500 px-6 py-3 rounded-full text-white font-bold hover:bg-emerald-600 transition"
            >
              Voir les logements
            </Link>

            <Link
              href="/contact"
              className="bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-gray-200 transition"
            >
              Contactez-nous
            </Link>

          </div>
        </div>

      </section>

      {/* CATEGORIES */}
      <section className="py-12 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Catégories populaires
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">

          <div className="p-6 bg-white shadow rounded-xl hover:scale-105 transition">
            🏢 Appartement
          </div>

          <div className="p-6 bg-white shadow rounded-xl hover:scale-105 transition">
            🏡 Villa
          </div>

          <div className="p-6 bg-white shadow rounded-xl hover:scale-105 transition">
            🏠 Studio
          </div>

        </div>
      </section>

      {/* LOGEMENTS */}
      <section className="py-12 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-8">
          Logements populaires
        </h2>

        <div className="max-w-6xl mx-auto">
          <LogementList />
        </div>
      </section>

      {/* AVANTAGES */}
      <section className="py-12 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Pourquoi nous choisir ?
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">

          <div className="p-4">
            💰 Prix compétitifs
          </div>

          <div className="p-4">
            ⚡ Réservation rapide
          </div>

          <div className="p-4">
            📞 Support 24/7
          </div>

        </div>
      </section>

    </div>
  );
}
import Link from "next/link";

export default function LogementCard({ logement }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">
      <img
        src={logement.image}
        alt={logement.nom}
        className="w-full h-56 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold">
          {logement.nom}
        </h2>

        <p className="text-gray-500">
          {logement.categorie}
        </p>

        <p className="text-amber-500 font-bold mt-2">
          {logement.prix} DT / nuit
        </p>

        <Link
          href={`/logements/${logement.id}`}
          className="block mt-4 text-center bg-emerald-500 text-white py-2 rounded"
        >
          Voir détails
        </Link>
      </div>
    </div>
  );
}
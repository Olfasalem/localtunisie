import logements from "../../data/logements";
import ReserveButton from "../../components/ReserveButton";

export default async function Details({ params }) {
  const { id } = await params;

  const logement = logements.find(
    (l) => l.id == id
  );

  if (!logement) {
    return (
      <p className="p-6 text-red-500">
        Logement introuvable
      </p>
    );
  }

  return (
    <div className="p-6">
      <img
        src={logement.image}
        alt={logement.nom}
        className="w-full h-96 object-cover rounded"
      />

      <h1 className="text-4xl font-bold mt-4">
        {logement.nom}
      </h1>

      <p className="text-gray-600 mt-2">
        {logement.description}
      </p>

      <p className="text-amber-500 text-2xl font-bold mt-4">
        {logement.prix} DT / nuit
      </p>

      <ReserveButton />
    </div>
  );
}
"use client";

export default function ReserveButton() {
  return (
    <button
      className="bg-green-600 text-white px-6 py-3 rounded mt-5"
      onClick={() => alert("Réservation confirmée")}
    >
      Réserver
    </button>
  );
}
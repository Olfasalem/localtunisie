import ContactForm from "../components/ContactForm";

export default function ContactPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto py-6">
      
      {/* Formulaire */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">
          Envoyez-nous un message
        </h2>

        <ContactForm />
      </div>

      {/* Infos */}
      <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-md flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-6 text-cyan-400">
            Informations de Contact
          </h2>

          <p className="text-slate-300 mb-8">
            Une question ? Notre équipe vous répond sous 24h.
          </p>

          <div className="space-y-4">
            <p>📍 Adresse: Tunis</p>
            <p>📞 Téléphone: +216 71 000 000</p>
            <p>✉️ Email: support@localtunisie.tn</p>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 mt-6 text-xs text-slate-400">
          Horaires: Lundi - Vendredi
        </div>
      </div>
    </div>
  );
}
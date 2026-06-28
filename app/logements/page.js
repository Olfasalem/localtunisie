import LogementList from "../components/LogementList";

export default function PageLogements() {
  return (
    <div className="p-6">
      <h2 className="text-4xl font-bold mb-6">
        Nos Logements
      </h2>

      <LogementList />
    </div>
  );
}
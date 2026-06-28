import logements from "../data/logements";
import LogementCard from "./LogementCard";

export default function LogementList() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {logements.map((item) => (
        <LogementCard key={item.id} logement={item} />
      ))}
    </div>
  );
}
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-amber-500">
          LocaTunisie
        </h1>

        <ul className="flex gap-6 font-medium">
          <li>
            <Link href="/">Accueil</Link>
          </li>

          <li>
            <Link href="/logements">Logements</Link>
          </li>

          <li>
            <Link href="/inscription">Inscription</Link>
          </li>

          <li>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
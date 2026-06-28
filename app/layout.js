import "./globals.css";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata = {
  title: "LocaTunisie",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Header />
        <Navbar />

        <main className="container mx-auto p-6">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
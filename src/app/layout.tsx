import type { Metadata } from "next";
import { Figtree, Sansita } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const titulos = Sansita({ weight: "800", subsets: ["latin"], variable: "--titulos" });
const texto = Figtree({ subsets: ["latin"], variable: "--texto" });

export const metadata: Metadata = {
  title: { default: "Recetas salvadoreñas", template: "%s | Recetas salvadoreñas" },
  description: "Recetas de El Salvador para cocinar en casa, paso a paso.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${titulos.variable} ${texto.variable}`}>
      <body>
        <header className="cabecera">
          <Link href="/" className="marca">Recetas salvadoreñas</Link>
          <Link href="/recetas">Todas las recetas</Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}

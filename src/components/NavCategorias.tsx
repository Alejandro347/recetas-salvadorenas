"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Categoria } from "@/lib/recetas";

export function NavCategorias({ categorias }: { categorias: Categoria[] }) {
  const ruta = usePathname();
  const enlaces = [
    { href: "/recetas", nombre: "Todas" },
    ...categorias.map(({ slug, nombre }) => ({ href: `/categorias/${slug}`, nombre })),
  ];

  return (
    <nav className="categorias" aria-label="Categorías">
      {enlaces.map(({ href, nombre }) => (
        <Link key={href} href={href} aria-current={ruta === href ? "page" : undefined}>
          {nombre}
        </Link>
      ))}
    </nav>
  );
}

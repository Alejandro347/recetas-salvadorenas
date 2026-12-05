import { Suspense } from "react";
import { NavCategorias } from "@/components/NavCategorias";
import { obtenerCategorias } from "@/lib/recetas";

export default async function CatalogoLayout({ children }: LayoutProps<"/">) {
  const categorias = await obtenerCategorias();

  return (
    <div className="catalogo">
      <Suspense fallback={<div className="categorias" />}>
        <NavCategorias categorias={categorias} />
      </Suspense>
      {children}
    </div>
  );
}

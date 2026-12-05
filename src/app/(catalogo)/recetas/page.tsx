import type { Metadata } from "next";
import { Suspense } from "react";
import { Buscador } from "@/components/Buscador";
import { CargandoRecetas, ListaRecetas } from "@/components/ListaRecetas";
import { buscarRecetas } from "@/lib/recetas";

export const metadata: Metadata = { title: "Todas las recetas" };

export default function Recetas({ searchParams }: PageProps<"/recetas">) {
  return (
    <>
      <div className="encabezado">
        <h1>Todas las recetas</h1>
      </div>
      <Suspense fallback={<div className="mantel"><CargandoRecetas /></div>}>
        <Resultados searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Resultados({ searchParams }: Pick<PageProps<"/recetas">, "searchParams">) {
  const parametros = await searchParams;
  const buscar = String(parametros.buscar ?? "");
  const minutos = String(parametros.minutos ?? "");
  const recetas = await buscarRecetas(buscar, Number(minutos));

  return (
    <>
      <div className="encabezado">
        <Buscador key={`${buscar}|${minutos}`} buscar={buscar} minutos={minutos} />
        {recetas.length === 0 && (
          <p role="status">No hay recetas con esa búsqueda. Prueba con otro ingrediente o más tiempo.</p>
        )}
      </div>
      {recetas.length > 0 && (
        <div className="mantel">
          <ListaRecetas recetas={recetas} />
        </div>
      )}
    </>
  );
}

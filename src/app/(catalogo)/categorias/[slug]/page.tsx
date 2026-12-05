import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CargandoRecetas, ListaRecetas } from "@/components/ListaRecetas";
import { obtenerCategorias, obtenerRecetas } from "@/lib/recetas";

type Props = PageProps<"/categorias/[slug]">;

export async function generateStaticParams() {
  return (await obtenerCategorias()).map(({ slug }) => ({ slug }));
}

async function buscarCategoria(params: Props["params"]) {
  const { slug } = await params;
  return (await obtenerCategorias()).find((categoria) => categoria.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const categoria = await buscarCategoria(params);
  return { title: categoria?.nombre, description: categoria?.descripcion };
}

export default function PaginaCategoria({ params }: Props) {
  return (
    <Suspense fallback={<div className="mantel"><CargandoRecetas /></div>}>
      <Contenido params={params} />
    </Suspense>
  );
}

async function Contenido({ params }: Pick<Props, "params">) {
  const categoria = await buscarCategoria(params);
  if (!categoria) notFound();

  const recetas = (await obtenerRecetas()).filter((receta) => receta.categoria.slug === categoria.slug);

  return (
    <>
      <div className="encabezado">
        <h1>{categoria.nombre}</h1>
        <p>{categoria.descripcion}</p>
      </div>
      <div className="mantel">
        <ListaRecetas recetas={recetas} />
      </div>
    </>
  );
}

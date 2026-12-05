import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LimiteError } from "@/components/LimiteError";
import { Resenas } from "@/components/Resenas";
import { obtenerReceta, obtenerRecetas } from "@/lib/recetas";

type Props = PageProps<"/recetas/[slug]">;

export async function generateStaticParams() {
  return (await obtenerRecetas()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const receta = await obtenerReceta((await params).slug);
  return { title: receta?.titulo, description: receta?.descripcion };
}

export default async function PaginaReceta({ params }: Props) {
  const receta = await obtenerReceta((await params).slug);
  if (!receta) notFound();

  return (
    <article className="receta">
      <div className="receta-plato mantel">
        <Image src={`/platos/${receta.slug}.svg`} alt={`Ilustración de ${receta.titulo}`} width={400} height={400} preload />
      </div>

      <div className="receta-texto">
        <h1>{receta.titulo}</h1>
        <p className="entrada">{receta.descripcion}</p>
        <p>
          {receta.minutos} minutos, {receta.porciones} porciones. Más recetas en{" "}
          <Link href={`/categorias/${receta.categoria.slug}`}>{receta.categoria.nombre}</Link>.
        </p>

        <h2>Ingredientes</h2>
        <ul className="ingredientes">
          {receta.ingredientes.map((ingrediente) => (
            <li key={ingrediente}>
              <label><input type="checkbox" /> <span>{ingrediente}</span></label>
            </li>
          ))}
        </ul>

        <h2>Preparación</h2>
        <ol className="pasos">
          {receta.pasos.map((paso) => <li key={paso}>{paso}</li>)}
        </ol>

        <section>
          <h2>Reseñas</h2>
          <LimiteError mensaje="No pudimos cargar las reseñas.">
            <Suspense fallback={<p role="status">Cargando reseñas…</p>}>
              <Resenas recetaId={receta.id} />
            </Suspense>
          </LimiteError>
        </section>
      </div>
    </article>
  );
}

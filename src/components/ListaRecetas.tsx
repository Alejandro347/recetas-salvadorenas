import Image from "next/image";
import Link from "next/link";
import type { Receta } from "@/lib/recetas";

export function ListaRecetas({ recetas }: { recetas: Receta[] }) {
  return (
    <ul className="mesa">
      {recetas.map((receta) => (
        <li key={receta.slug}>
          <Link href={`/recetas/${receta.slug}`}>
            <Image src={`/platos/${receta.slug}.svg`} alt="" width={400} height={400} />
            <span className="etiqueta">
              <strong>{receta.titulo}</strong>
              {receta.minutos} minutos
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CargandoRecetas() {
  return (
    <div className="mesa" role="status" aria-label="Cargando recetas">
      {Array.from({ length: 4 }, (_, i) => (
        <span key={i} className="plato-vacio" />
      ))}
    </div>
  );
}

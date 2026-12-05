import Link from "next/link";

export default function NoEncontrada() {
  return (
    <div className="aviso">
      <h1>Esta receta no está en el menú</h1>
      <p>Revisa la dirección o busca otro plato.</p>
      <Link href="/recetas" className="boton">Ver todas las recetas</Link>
    </div>
  );
}

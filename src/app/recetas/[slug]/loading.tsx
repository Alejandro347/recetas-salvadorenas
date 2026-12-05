export default function Cargando() {
  return (
    <div className="receta" role="status" aria-label="Cargando receta">
      <div className="receta-plato mantel"><span className="plato-vacio" /></div>
      <div className="receta-texto"><p>Cargando receta…</p></div>
    </div>
  );
}

import Form from "next/form";

export function Buscador({ buscar = "", minutos = "" }: { buscar?: string; minutos?: string }) {
  return (
    <Form action="/recetas" className="buscador" role="search">
      <label>
        Plato o ingrediente
        <input type="search" name="buscar" defaultValue={buscar} placeholder="Queso, yuca, elote…" />
      </label>
      <label>
        Tiempo
        <select name="minutos" defaultValue={minutos}>
          <option value="">Cualquiera</option>
          <option value="30">Hasta 30 minutos</option>
          <option value="60">Hasta 1 hora</option>
        </select>
      </label>
      <button>Buscar</button>
    </Form>
  );
}

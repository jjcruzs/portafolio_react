import { useEffect, useState } from "react";
import TarjetaProyecto from "../components/TarjetaProyecto";
import Paginacion from "../components/Paginacion";

const POR_PAGINA = 10;

function Proyectos() {
  const [proyectos, setProyectos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [pagina, setPagina] = useState(1);

  useEffect(() => {
    fetch("/proyectos.json")
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error("Error " + respuesta.status);
        return respuesta.json();
      })
      .then((datos) => setProyectos(datos))
      .catch((e) => setError(`No se pudieron cargar los proyectos (${e.message})`))
      .finally(() => setCargando(false));
  }, []);

  const cambiarPagina = (numero) => {
    setPagina(numero);
    window.scrollTo(0, 0);
  };

  if (cargando) return <p className="mensaje">Cargando proyectos...</p>;
  if (error) return <p className="mensaje">{error}</p>;

  const totalPaginas = Math.ceil(proyectos.length / POR_PAGINA);
  const inicio = (pagina - 1) * POR_PAGINA;
  const visibles = proyectos.slice(inicio, inicio + POR_PAGINA);

  return (
    <div className="contenedor">
      <section className="seccion">
        <span className="etiqueta">Portafolio</span>
        <h1>Mis proyectos</h1>
      </section>

      <p className="resultados">
        Mostrando {visibles.length} de {proyectos.length} proyectos
      </p>

      <div className="grilla">
        {visibles.map((p) => (
          <TarjetaProyecto key={p.id} proyecto={p} />
        ))}
      </div>

      <Paginacion pagina={pagina} totalPaginas={totalPaginas} cambiarPagina={cambiarPagina} />
    </div>
  );
}

export default Proyectos;
import { useEffect, useState } from "react";
import TarjetaProyecto from "../components/TarjetaProyecto";
import Paginacion from "../components/Paginacion";
import Filtros from "../components/Filtros";
import Sidebar from "../components/Sidebar";

const POR_PAGINA = 10;

function Proyectos() {
  const [proyectos, setProyectos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [pagina, setPagina] = useState(1);
  const [texto, setTexto] = useState("");
  const [categoria, setCategoria] = useState("");
  const [filtro, setFiltro] = useState({ texto: "", categoria: "" });
  const [seleccionado, setSeleccionado] = useState(null);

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

  const filtrar = () => {
    setFiltro({ texto: texto, categoria: categoria });
    setPagina(1);
  };

  const limpiar = () => {
    setTexto("");
    setCategoria("");
    setFiltro({ texto: "", categoria: "" });
    setPagina(1);
  };

  if (cargando) return <p className="mensaje">Cargando proyectos...</p>;
  if (error) return <p className="mensaje">{error}</p>;

  const categorias = [...new Set(proyectos.map((p) => p.categoria))];

  const filtrados = proyectos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(filtro.texto.toLowerCase()) &&
      (filtro.categoria === "" || p.categoria === filtro.categoria)
  );

  const totalPaginas = Math.ceil(filtrados.length / POR_PAGINA);
  const inicio = (pagina - 1) * POR_PAGINA;
  const visibles = filtrados.slice(inicio, inicio + POR_PAGINA);

  return (
    <div className="contenedor">
      <section className="seccion">
        <span className="etiqueta">Portafolio</span>
        <h1>Mis proyectos</h1>
      </section>

      <Filtros
        texto={texto}
        categoria={categoria}
        categorias={categorias}
        cambiarTexto={setTexto}
        cambiarCategoria={setCategoria}
        filtrar={filtrar}
        limpiar={limpiar}
      />

      <p className="resultados">
        Mostrando {visibles.length} de {filtrados.length} proyectos
      </p>

      {filtrados.length === 0 ? (
        <p className="mensaje">No hay proyectos con esos filtros.</p>
      ) : (
        <div className="grilla">
          {visibles.map((p) => (
            <TarjetaProyecto key={p.id} proyecto={p} verDetalle={setSeleccionado} />
          ))}
        </div>
      )}

      <Paginacion pagina={pagina} totalPaginas={totalPaginas} cambiarPagina={cambiarPagina} />

      <Sidebar proyecto={seleccionado} cerrar={() => setSeleccionado(null)} />
    </div>
  );
}

export default Proyectos;
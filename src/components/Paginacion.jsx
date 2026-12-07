import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

function Paginacion(props) {
  if (props.totalPaginas <= 1) return null;

  const numeros = [];
  for (let i = 1; i <= props.totalPaginas; i++) {
    numeros.push(i);
  }

  return (
    <div className="paginacion">
      <button
        className="pagina-boton"
        disabled={props.pagina === 1}
        onClick={() => props.cambiarPagina(props.pagina - 1)}
      >
        <FaChevronLeft /> Anterior
      </button>

      {numeros.map((numero) => (
        <button
          key={numero}
          className={numero === props.pagina ? "pagina-boton activa" : "pagina-boton"}
          onClick={() => props.cambiarPagina(numero)}
        >
          {numero}
        </button>
      ))}

      <button
        className="pagina-boton"
        disabled={props.pagina === props.totalPaginas}
        onClick={() => props.cambiarPagina(props.pagina + 1)}
      >
        Siguiente <FaChevronRight />
      </button>
    </div>
  );
}

export default Paginacion;
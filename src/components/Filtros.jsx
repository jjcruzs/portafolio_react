import { FaSearch, FaFilter, FaTimes } from "react-icons/fa";
import Boton from "./Boton";

function Filtros(props) {
  return (
    <div className="filtros">
      <label className="filtro-campo">
        <FaSearch />
        <input
          type="text"
          placeholder="Buscar por nombre"
          value={props.texto}
          onChange={(e) => props.cambiarTexto(e.target.value)}
        />
      </label>

      <select
        className="filtro-select"
        value={props.categoria}
        onChange={(e) => props.cambiarCategoria(e.target.value)}
      >
        <option value="">Todas las categorías</option>
        {props.categorias.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <Boton texto={<><FaFilter /> Filtrar</>} clase="boton-principal" onClick={props.filtrar} />
      <Boton texto={<><FaTimes /> Limpiar filtros</>} clase="boton-secundario" onClick={props.limpiar} />
    </div>
  );
}

export default Filtros;
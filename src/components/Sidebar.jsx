import { FaTimes } from "react-icons/fa";

function Sidebar(props) {
  if (!props.proyecto) return null;

  const p = props.proyecto;

  return (
    <div className="sidebar-fondo" onClick={props.cerrar}>
      <aside className="sidebar" onClick={(e) => e.stopPropagation()}>
        <button className="sidebar-cerrar" onClick={props.cerrar}>
          <FaTimes />
        </button>

        <span className="proyecto-categoria">{p.categoria}</span>
        <h2>{p.nombre}</h2>
        <p className="sidebar-descripcion">{p.descripcion}</p>

        <ul className="sidebar-datos">
          <li>
            <strong>Categoría</strong>
            <span>{p.categoria}</span>
          </li>
          <li>
            <strong>Estado</strong>
            <span>{p.estado}</span>
          </li>
          <li>
            <strong>Año</strong>
            <span>{p.anio}</span>
          </li>
          <li>
            <strong>Cliente</strong>
            <span>{p.cliente}</span>
          </li>
          <li>
            <strong>Duración</strong>
            <span>{p.duracion}</span>
          </li>
        </ul>

        <h3>Tecnologías</h3>
        <div className="sidebar-tecnologias">
          {p.tecnologias.map((tec) => (
            <span key={tec} className="chip">
              {tec}
            </span>
          ))}
        </div>
      </aside>
    </div>
  );
}

export default Sidebar;
import { usePortafolio } from "../context/PortafolioContext";

const opciones = [
  { id: "inicio", texto: "Inicio" },
  { id: "proyectos", texto: "Proyectos" },
  { id: "stack", texto: "Stack" },
  { id: "contacto", texto: "Contacto" },
  { id: "propuesta", texto: "Propuesta de valor" },
];

function Navbar(props) {
  const { datos } = usePortafolio();

  return (
    <header className="header">
      <div className="contenedor header-contenido">
        <button className="logo" onClick={() => props.cambiarVista("inicio")}>
          <span className="logo-iniciales">{datos.perfil.iniciales}</span>
          {datos.perfil.nombre}
        </button>

        <nav className="navbar">
          {opciones.map((opcion) => (
            <button
              key={opcion.id}
              className={props.vista === opcion.id ? "nav-link activo" : "nav-link"}
              onClick={() => props.cambiarVista(opcion.id)}
            >
              {opcion.texto}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
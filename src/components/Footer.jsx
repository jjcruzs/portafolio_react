import { usePortafolio } from "../context/PortafolioContext";
import Redes from "./Redes";

function Footer(props) {
  const { datos } = usePortafolio();
  const perfil = datos.perfil;

  return (
    <footer className="footer">
      <div className="contenedor footer-contenido">
        <div className="footer-columna">
          <h3>{perfil.nombre}</h3>
          <p>{perfil.rol}</p>
          <p>{perfil.ciudad}</p>
        </div>

        <div className="footer-columna">
          <h4>Secciones</h4>
          <button onClick={() => props.cambiarVista("proyectos")}>Proyectos</button>
          <button onClick={() => props.cambiarVista("stack")}>Stack tecnológico</button>
          <button onClick={() => props.cambiarVista("contacto")}>Contacto</button>
        </div>

        <div className="footer-columna">
          <h4>Contacto</h4>
          <a href={`mailto:${perfil.correo}`}>{perfil.correo}</a>
          <Redes lista={datos.redes} soloIconos={true} />
        </div>
      </div>

      <p className="footer-copy">© 2026 {perfil.nombre} · Hecho con React y asistido con IA</p>
    </footer>
  );
}

export default Footer;
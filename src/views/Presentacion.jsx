import { FaBookOpen, FaBullhorn, FaBullseye, FaArrowRight, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { usePortafolio } from "../context/PortafolioContext";
import Boton from "../components/Boton";
import Tarjeta from "../components/Tarjeta";
import Redes from "../components/Redes";

const iconosBio = [FaBookOpen, FaBullhorn, FaBullseye];

function Presentacion(props) {
  const { datos } = usePortafolio();
  const perfil = datos.perfil;

  return (
    <div className="contenedor">
      <section className="banner">
        <div className="banner-texto">
          <span className="saludo">Hola, soy</span>
          <h1>{perfil.nombre}</h1>
          <p className="rol">{perfil.rol}</p>
          <p className="frase">{perfil.frase}</p>
          <p className="ciudad">
            <FaMapMarkerAlt /> {perfil.ciudad}
          </p>

          <div className="banner-botones">
            <Boton
              texto={<>Ver proyectos <FaArrowRight /></>}
              clase="boton-principal"
              onClick={() => props.cambiarVista("proyectos")}
            />
            <Boton
              texto={<><FaEnvelope /> Contáctame</>}
              clase="boton-secundario"
              onClick={() => props.cambiarVista("contacto")}
            />
          </div>
        </div>

        <img className="banner-foto" src={perfil.foto} alt={`Foto de ${perfil.nombre}`} />
      </section>

      <section className="seccion">
        <span className="etiqueta">Sobre mí</span>
        <h2>Biografía</h2>
        <p className="seccion-descripcion">{perfil.descripcion}</p>

        <div className="grilla">
          {datos.biografia.map((item, i) => {
            const Icono = iconosBio[i];
            return <Tarjeta key={item.titulo} icono={<Icono />} titulo={item.titulo} texto={item.texto} />;
          })}
        </div>
      </section>

      <section className="seccion">
        <span className="etiqueta">Conectemos</span>
        <h2>Redes sociales</h2>
        <Redes lista={datos.redes} />
      </section>
    </div>
  );
}

export default Presentacion;
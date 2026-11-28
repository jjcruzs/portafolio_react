import { SiClaude, SiGithubcopilot, SiGooglegemini } from "react-icons/si";
import { FaGraduationCap } from "react-icons/fa";
import { usePortafolio } from "../context/PortafolioContext";
import Tarjeta from "../components/Tarjeta";

const iconosIA = {
  claude: <SiClaude />,
  copilot: <SiGithubcopilot />,
  gemini: <SiGooglegemini />,
};

function Stack() {
  const { datos } = usePortafolio();

  return (
    <div className="contenedor">
      <section className="seccion">
        <span className="etiqueta">Stack tecnológico y estudios</span>
        <h1>Las herramientas con las que construyo</h1>
      </section>

      <section className="seccion">
        <h2>Tecnologías</h2>
        <div className="grilla">
          {datos.stack.map((tec) => (
            <Tarjeta key={tec.nombre} imagen={tec.imagen} titulo={tec.nombre} texto={tec.descripcion} />
          ))}
        </div>
      </section>

      <section className="seccion">
        <h2>Herramientas de IA utilizadas</h2>
        <div className="grilla">
          {datos.herramientasIA.map((ia) => (
            <Tarjeta key={ia.nombre} icono={iconosIA[ia.icono]} titulo={ia.nombre} texto={ia.descripcion} />
          ))}
        </div>
      </section>

      <section className="seccion">
        <h2>Estudios</h2>
        {datos.estudios.map((estudio) => (
          <div key={estudio.titulo} className="estudio">
            <FaGraduationCap className="estudio-icono" />
            <div>
              <h3>{estudio.titulo}</h3>
              <p>{estudio.lugar}</p>
            </div>
            <span className="estudio-fecha">{estudio.fecha}</span>
          </div>
        ))}
      </section>

      <section className="seccion">
        <h2>Experiencia laboral</h2>
        <div className="timeline">
          {datos.experiencia.map((trabajo, i) => (
            <div key={i} className="timeline-item">
              <span className="timeline-punto"></span>
              <span className="timeline-fecha">{trabajo.fecha}</span>
              <h3>{trabajo.cargo}</h3>
              <p className="timeline-empresa">{trabajo.empresa}</p>
              <p>{trabajo.descripcion}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Stack;
import { FaLaptopCode, FaBullhorn, FaShoppingCart, FaRobot, FaSearch, FaPencilRuler, FaRocket, FaChartLine } from "react-icons/fa";
import Carrusel from "../components/Carrusel";
import Tarjeta from "../components/Tarjeta";
import Boton from "../components/Boton";

const beneficios = [
  {
    titulo: "Sitios web que convierten",
    texto: "Diseño y desarrollo páginas en React pensadas para que cada visitante se convierta en cliente.",
    icono: FaLaptopCode,
  },
  {
    titulo: "Pauta que vende",
    texto: "Creo y optimizo campañas en Meta Ads con objetivos claros y resultados que se pueden medir.",
    icono: FaBullhorn,
  },
  {
    titulo: "E-commerce listo para vender",
    texto: "Monto tiendas online, conecto los envíos y lanzo las campañas para conseguir las primeras ventas.",
    icono: FaShoppingCart,
  },
  {
    titulo: "Automatización con IA",
    texto: "Uso inteligencia artificial y chatbots para responder a tus clientes y ahorrarte tiempo.",
    icono: FaRobot,
  },
];

const pasos = [
  {
    titulo: "1. Analizo",
    texto: "Conozco tu negocio, tu público y lo que quieres lograr.",
    icono: FaSearch,
  },
  {
    titulo: "2. Diseño y desarrollo",
    texto: "Construyo la página o la tienda con un diseño claro y rápido.",
    icono: FaPencilRuler,
  },
  {
    titulo: "3. Lanzo",
    texto: "Publico el sitio y activo las campañas para atraer visitantes.",
    icono: FaRocket,
  },
  {
    titulo: "4. Mido y mejoro",
    texto: "Reviso las métricas y ajusto todo para vender más.",
    icono: FaChartLine,
  },
];

function Propuesta(props) {
  return (
    <div className="contenedor">
      <section className="seccion">
        <span className="etiqueta">Propuesta de valor</span>
        <h1>Código y marketing en un solo lugar</h1>
        <p className="propuesta-subtitulo">No solo construyo tu página: también la pongo a vender.</p>
      </section>

      <section className="seccion">
        <Carrusel slides={beneficios} />
      </section>

      <section className="seccion">
        <span className="etiqueta">Cómo trabajo</span>
        <h2>Del análisis a los resultados</h2>
        <div className="grilla grilla-pasos">
          {pasos.map((paso) => {
            const Icono = paso.icono;
            return <Tarjeta key={paso.titulo} icono={<Icono />} titulo={paso.titulo} texto={paso.texto} />;
          })}
        </div>
      </section>

      <section className="seccion cta">
        <h2>¿Tienes un proyecto en mente?</h2>
        <p>Cuéntame tu idea y te ayudo a llevarla a internet y a conseguir clientes.</p>
        <Boton texto="Hablemos" clase="boton-principal" onClick={() => props.cambiarVista("contacto")} />
      </section>
    </div>
  );
}

export default Propuesta;
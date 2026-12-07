import { FaLaptopCode, FaBullhorn, FaShoppingCart, FaRobot } from "react-icons/fa";
import Carrusel from "../components/Carrusel";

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

function Propuesta() {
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
    </div>
  );
}

export default Propuesta;
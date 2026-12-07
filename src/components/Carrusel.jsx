import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

function Carrusel(props) {
  const [actual, setActual] = useState(0);
  const total = props.slides.length;

  const siguiente = () => setActual((actual + 1) % total);
  const anterior = () => setActual((actual - 1 + total) % total);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setActual((actual + 1) % total);
    }, 5000);
    return () => clearInterval(intervalo);
  }, [actual, total]);

  const slide = props.slides[actual];
  const Icono = slide.icono;

  return (
    <div className="carrusel">
      <button className="carrusel-flecha" onClick={anterior}>
        <FaChevronLeft />
      </button>

      <div className="carrusel-slide" key={actual}>
        <span className="carrusel-icono">
          <Icono />
        </span>
        <h3>{slide.titulo}</h3>
        <p>{slide.texto}</p>
      </div>

      <button className="carrusel-flecha" onClick={siguiente}>
        <FaChevronRight />
      </button>

      <div className="carrusel-puntos">
        {props.slides.map((s, i) => (
          <button
            key={s.titulo}
            className={i === actual ? "punto activo" : "punto"}
            onClick={() => setActual(i)}
          ></button>
        ))}
      </div>
    </div>
  );
}

export default Carrusel;
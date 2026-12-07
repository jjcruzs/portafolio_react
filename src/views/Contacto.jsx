import Chat from "../components/Chat";
import Formulario from "../components/Formulario";

function Contacto() {
  return (
    <div className="contenedor">
      <section className="seccion">
        <span className="etiqueta">Chat y contacto</span>
        <h1>Hablemos de tu proyecto</h1>
        <p className="propuesta-subtitulo">Pregúntale a mi asistente de IA o déjame tus datos y te contacto.</p>
      </section>

      <section className="seccion contacto-grilla">
        <Chat />
        <Formulario />
      </section>
    </div>
  );
}

export default Contacto;
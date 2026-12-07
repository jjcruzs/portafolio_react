import { useEffect, useRef, useState } from "react";
import { FaRobot, FaPaperPlane, FaTrash } from "react-icons/fa";

const API_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODELO = "openai/gpt-oss-120b";

const instrucciones =
  "Eres el asistente del portafolio de Juan José Cruz, trafficker digital y desarrollador en formación de Cali, Colombia. " +
  "Ayudas a posibles clientes a conocer sus servicios: páginas web con React, campañas en Meta Ads, tiendas e-commerce y automatización con IA. " +
  "Responde siempre en español, de forma amable y breve (máximo 4 frases), en texto plano sin formato Markdown. " +
  "Si te piden algo que no tenga que ver con estos servicios, explica con amabilidad que solo puedes ayudar con eso " +
  "y sugiere usar el formulario de contacto.";

function cargarHistorial() {
  try {
    const guardado = localStorage.getItem("historialChat");
    return guardado ? JSON.parse(guardado) : [];
  } catch {
    return [];
  }
}

function Chat() {
  const [mensajes, setMensajes] = useState(cargarHistorial);
  const [texto, setTexto] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const finRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("historialChat", JSON.stringify(mensajes));
    if (finRef.current) finRef.current.scrollTop = finRef.current.scrollHeight;
  }, [mensajes]);

  const enviar = (e) => {
    e.preventDefault();
    if (texto.trim() === "" || cargando) return;

    const anteriores = mensajes;
    const nuevos = [...mensajes, { rol: "user", texto: texto.trim() }];
    setMensajes(nuevos);
    setTexto("");
    setError("");
    setCargando(true);

    const recientes = nuevos.slice(-9).map((m) => ({
      role: m.rol === "user" ? "user" : "assistant",
      content: m.texto,
    }));

    fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: MODELO,
        messages: [{ role: "system", content: instrucciones }, ...recientes],
        max_tokens: 1000,
        reasoning_effort: "low",
      }),
    })
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error("Error " + respuesta.status);
        return respuesta.json();
      })
      .then((datos) => {
        setMensajes([...nuevos, { rol: "assistant", texto: datos.choices[0].message.content }]);
      })
      .catch((e) => {
        console.error(e);
        setMensajes(anteriores);
        setError("No se pudo conectar con la IA. Intenta de nuevo en un momento.");
      })
      .finally(() => setCargando(false));
  };

  const borrar = () => {
    setMensajes([]);
    setError("");
  };

  return (
    <div className="chat">
      <div className="chat-encabezado">
        <span className="chat-avatar">
          <FaRobot />
        </span>
        <div>
          <h2>Asistente con IA</h2>
          <p>Conectado a GPT-OSS por Groq</p>
        </div>
        <button className="chat-borrar" onClick={borrar} title="Borrar historial">
          <FaTrash />
        </button>
      </div>

      <div className="chat-mensajes" ref={finRef}>
        {mensajes.length === 0 && (
          <p className="chat-vacio">
            ¡Hola! Soy el asistente de Juan José. Pregúntame por sus servicios, proyectos o experiencia.
          </p>
        )}

        {mensajes.map((m, i) => (
          <p key={i} className={m.rol === "user" ? "burbuja burbuja-usuario" : "burbuja burbuja-ia"}>
            {m.texto}
          </p>
        ))}

        {cargando && <p className="burbuja burbuja-ia escribiendo">Escribiendo...</p>}
      </div>

      {error && <p className="chat-error">{error}</p>}

      <form className="chat-formulario" onSubmit={enviar}>
        <input
          type="text"
          placeholder="Escribe tu pregunta..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <button type="submit" className="chat-enviar" disabled={cargando}>
          <FaPaperPlane />
        </button>
      </form>
    </div>
  );
}

export default Chat;
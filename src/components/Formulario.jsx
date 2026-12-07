import { useState } from "react";
import { FaCheckCircle, FaPaperPlane } from "react-icons/fa";
import Campo from "./Campo";
import Boton from "./Boton";

const vacio = { nombre: "", apellidos: "", correo: "", telefono: "", descripcion: "" };

const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/;
const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const soloNumeros = /^[0-9]+$/;

function validar(datos) {
  const errores = {};

  if (datos.nombre.trim() === "") errores.nombre = "El nombre es obligatorio";
  else if (!soloLetras.test(datos.nombre)) errores.nombre = "Solo se permiten letras";
  else if (datos.nombre.length > 20) errores.nombre = "Máximo 20 caracteres";

  if (datos.apellidos.trim() === "") errores.apellidos = "Los apellidos son obligatorios";
  else if (!soloLetras.test(datos.apellidos)) errores.apellidos = "Solo se permiten letras";
  else if (datos.apellidos.length > 20) errores.apellidos = "Máximo 20 caracteres";

  if (datos.correo.trim() === "") errores.correo = "El correo es obligatorio";
  else if (!correoValido.test(datos.correo)) errores.correo = "Escribe un correo válido";

  if (datos.telefono.trim() === "") errores.telefono = "El teléfono es obligatorio";
  else if (!soloNumeros.test(datos.telefono)) errores.telefono = "Solo se permiten números";

  if (datos.descripcion.trim() === "") errores.descripcion = "Cuéntame sobre tu proyecto";

  return errores;
}

function Formulario() {
  const [datos, setDatos] = useState(vacio);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState("");

  const cambiar = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
    setEnviado("");
  };

  const enviar = (e) => {
    e.preventDefault();
    const nuevosErrores = validar(datos);
    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length === 0) {
      setEnviado(`¡Gracias, ${datos.nombre}! Recibí tu mensaje y te contactaré pronto.`);
      setDatos(vacio);
    }
  };

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <h2>Déjame tus datos</h2>

      <div className="formulario-fila">
        <Campo etiqueta="Nombre" nombre="nombre" tipo="text" valor={datos.nombre} onChange={cambiar} placeholder="Tu nombre" maximo={20} error={errores.nombre} />
        <Campo etiqueta="Apellidos" nombre="apellidos" tipo="text" valor={datos.apellidos} onChange={cambiar} placeholder="Tus apellidos" maximo={20} error={errores.apellidos} />
      </div>

      <div className="formulario-fila">
        <Campo etiqueta="Correo" nombre="correo" tipo="email" valor={datos.correo} onChange={cambiar} placeholder="correo@ejemplo.com" error={errores.correo} />
        <Campo etiqueta="Teléfono" nombre="telefono" tipo="tel" valor={datos.telefono} onChange={cambiar} placeholder="3001234567" error={errores.telefono} />
      </div>

      <Campo etiqueta="Descripción del proyecto" nombre="descripcion" tipo="textarea" valor={datos.descripcion} onChange={cambiar} placeholder="¿Qué necesitas?" error={errores.descripcion} />

      <Boton texto={<><FaPaperPlane /> Enviar</>} clase="boton-principal" />

      {enviado && (
        <p className="formulario-exito">
          <FaCheckCircle /> {enviado}
        </p>
      )}
    </form>
  );
}

export default Formulario;
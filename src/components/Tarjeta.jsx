function Tarjeta(props) {
  return (
    <article className="tarjeta">
      {props.imagen && (
        <img className="tarjeta-imagen" src={props.imagen} alt={props.titulo} />
      )}
      {props.icono && <span className="tarjeta-icono">{props.icono}</span>}
      <h3>{props.titulo}</h3>
      <p>{props.texto}</p>
    </article>
  );
}

export default Tarjeta;
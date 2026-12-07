function Campo(props) {
  return (
    <label className="campo">
      <span>{props.etiqueta}</span>
      {props.tipo === "textarea" ? (
        <textarea
          name={props.nombre}
          value={props.valor}
          onChange={props.onChange}
          placeholder={props.placeholder}
          rows="4"
        />
      ) : (
        <input
          type={props.tipo}
          name={props.nombre}
          value={props.valor}
          onChange={props.onChange}
          placeholder={props.placeholder}
          maxLength={props.maximo}
        />
      )}
      {props.error && <small className="campo-error">{props.error}</small>}
    </label>
  );
}

export default Campo;
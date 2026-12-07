function TarjetaProyecto(props) {
  const p = props.proyecto;

  return (
    <article className="tarjeta proyecto">
      <div className="proyecto-encabezado">
        <span className="proyecto-categoria">{p.categoria}</span>
        <span className={p.estado === "Terminado" ? "proyecto-estado terminado" : "proyecto-estado"}>
          {p.estado}
        </span>
      </div>

      <h3>{p.nombre}</h3>
      <p>{p.descripcion}</p>

      <div className="proyecto-pie">
        <span className="proyecto-anio">{p.anio}</span>
      </div>
    </article>
  );
}

export default TarjetaProyecto;
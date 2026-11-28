function Boton(props) {
  return (
    <button className={`boton ${props.clase || ""}`} onClick={props.onClick}>
      {props.texto}
    </button>
  );
}

export default Boton;
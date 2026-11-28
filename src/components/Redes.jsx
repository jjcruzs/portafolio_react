import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const iconos = {
  github: <FaGithub />,
  linkedin: <FaLinkedin />,
  instagram: <FaInstagram />,
};

function Redes(props) {
  return (
    <div className={props.soloIconos ? "redes redes-iconos" : "redes"}>
      {props.lista.map((red) => (
        <a key={red.nombre} href={red.url} target="_blank" rel="noreferrer" className="red">
          {iconos[red.icono]}
          {!props.soloIconos && <span>{red.nombre}</span>}
        </a>
      ))}
    </div>
  );
}

export default Redes;
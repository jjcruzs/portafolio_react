import { useState } from "react";
import "./App.css";
import { usePortafolio } from "./context/PortafolioContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Presentacion from "./views/Presentacion";
import Stack from "./views/Stack";
import Proyectos from "./views/Proyectos";
import Propuesta from "./views/Propuesta";
import EnConstruccion from "./views/EnConstruccion";


function App() {
  const { cargando, error } = usePortafolio();
  const [vista, setVista] = useState("inicio");

  const cambiarVista = (nuevaVista) => {
    setVista(nuevaVista);
    window.scrollTo(0, 0);
  };

  if (cargando) return <p className="mensaje">Cargando portafolio...</p>;
  if (error) return <p className="mensaje">{error}</p>;

  return (
    <div className="app">
      <Navbar vista={vista} cambiarVista={cambiarVista} />

      <main>
        {vista === "inicio" && <Presentacion cambiarVista={cambiarVista} />}
        {vista === "stack" && <Stack />}
        {vista === "proyectos" && <Proyectos />}
        {vista === "contacto" && <EnConstruccion titulo="Chat y contacto" />}
        {vista === "propuesta" && <Propuesta cambiarVista={cambiarVista} />}
      </main>

      <Footer cambiarVista={cambiarVista} />
    </div>
  );
}

export default App;
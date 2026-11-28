import { createContext, useContext, useEffect, useState } from "react";

const PortafolioContext = createContext();

export function PortafolioProvider(props) {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/datos.json")
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error("Error " + respuesta.status);
        return respuesta.json();
      })
      .then((info) => setDatos(info))
      .catch((e) => setError(`No se pudo cargar la información (${e.message})`))
      .finally(() => setCargando(false));
  }, []);

  return (
    <PortafolioContext.Provider value={{ datos, cargando, error }}>
      {props.children}
    </PortafolioContext.Provider>
  );
}

export function usePortafolio() {
  return useContext(PortafolioContext);
}
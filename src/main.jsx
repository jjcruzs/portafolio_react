import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { PortafolioProvider } from "./context/PortafolioContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PortafolioProvider>
      <App />
    </PortafolioProvider>
  </StrictMode>
);
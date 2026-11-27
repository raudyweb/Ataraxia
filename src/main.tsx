// Developed by RAUDY
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
// Fuentes alojadas en la propia web (sin Google Fonts)
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "./index.css";

const tree = (
  <HelmetProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </HelmetProvider>
);

const root = document.getElementById("root")!;
// Si la página viene ya generada (prerender), React la "activa" sin volver a pintarla
if (root.hasChildNodes()) hydrateRoot(root, tree);
else createRoot(root).render(tree);

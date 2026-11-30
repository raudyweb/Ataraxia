import type { ComponentType } from "react";
import { Route, Routes } from "react-router-dom";
import Index from "./pages/Index.tsx";
import Masajes from "./pages/Masajes.tsx";
import Holisticas from "./pages/Holisticas.tsx";
import Retiros from "./pages/Retiros.tsx";
import NotFound from "./pages/NotFound.tsx";
import { CookiePolicy, LegalNotice, PrivacyPolicy } from "./pages/Legal.tsx";
import ScrollToHash from "./components/ScrollToHash";
import { LangProvider, ROUTES, type Lang, type PageKey } from "./i18n";

const PAGES: Record<Exclude<PageKey, "notFound">, ComponentType> = {
  home: Index,
  masajes: Masajes,
  holisticas: Holisticas,
  retiros: Retiros,
  legal: LegalNotice,
  privacy: PrivacyPolicy,
  cookies: CookiePolicy,
};

const notFoundFor = (lang: Lang) => (
  <LangProvider lang={lang} page="notFound">
    <NotFound />
  </LangProvider>
);

/** Rutas de la web en los dos idiomas. El router (navegador o servidor) lo pone quien la usa. */
const App = () => (
  <>
    <ScrollToHash />
    <Routes>
      {ROUTES.map(({ page, lang, path }) => {
        const Page = PAGES[page];
        return (
          <Route
            key={path}
            path={path}
            element={
              <LangProvider lang={lang} page={page}>
                <Page />
              </LangProvider>
            }
          />
        );
      })}
      <Route path="/ca/*" element={notFoundFor("ca")} />
      <Route path="*" element={notFoundFor("es")} />
    </Routes>
  </>
);

export default App;

import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import RolagemSuave from "./motion/RolagemSuave";
import Abertura from "./components/Abertura";
import Cabecalho from "./components/Cabecalho";
import Rodape from "./components/Rodape";
import Flutuante from "./components/Flutuante";
import { seoDe } from "./lib/seo";
import Home from "./pages/Home";
import Tema from "./pages/Tema";
import TerapiaAnsiedade from "./pages/TerapiaAnsiedade";
import ConteudosPagina from "./pages/ConteudosPagina";
import ArtigoPagina from "./pages/ArtigoPagina";
import TriagemPagina from "./pages/TriagemPagina";
import Privacidade from "./pages/Privacidade";
import BaseCientifica from "./pages/BaseCientifica";
import NaoEncontrada from "./pages/NaoEncontrada";

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    const s = seoDe(pathname);
    document.title = s.titulo;
    document.querySelector('meta[name="description"]')?.setAttribute("content", s.descricao);
  }, [pathname]);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:rounded-full focus:bg-mata focus:px-5 focus:py-3 focus:text-creme"
      >
        Pular para o conteúdo
      </a>
      <RolagemSuave />
      <Abertura />
      <Cabecalho />
      <main id="conteudo">
        <Routes key={pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/terapia/:slug" element={<Tema />} />
          <Route path="/terapia-para-ansiedade" element={<TerapiaAnsiedade />} />
          <Route path="/conteudos" element={<ConteudosPagina />} />
          <Route path="/conteudos/:slug" element={<ArtigoPagina />} />
          <Route path="/triagem" element={<TriagemPagina />} />
          <Route path="/privacidade" element={<Privacidade />} />
          <Route path="/base-cientifica" element={<BaseCientifica />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Rodape />
      <Flutuante />
    </>
  );
}

import Hero from "../components/sections/Hero";
import Sobre from "../components/sections/Sobre";
import SecaoTriagem from "../components/sections/SecaoTriagem";
import Espelho from "../components/sections/Espelho";
import Manifesto from "../components/sections/Manifesto";
import Temas from "../components/sections/Temas";
import Abordagem from "../components/sections/Abordagem";
import Etapas from "../components/sections/Etapas";
import Online from "../components/sections/Online";
import Conteudos from "../components/sections/Conteudos";
import Faq from "../components/sections/Faq";
import Contato from "../components/sections/Contato";

export default function Home() {
  return (
    <>
      <Hero />
      <Sobre />
      <SecaoTriagem />
      <Espelho />
      <Manifesto />
      <Temas />
      <Abordagem />
      <Etapas />
      <Online />
      <Conteudos />
      <Faq />
      <Contato />
    </>
  );
}

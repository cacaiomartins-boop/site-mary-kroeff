import { useParams } from "react-router";
import { clinic, mensagens } from "../data/clinic";
import { artigos } from "../lib/artigos";
import PaginaBase, { Convite } from "../components/PaginaBase";
import Texto from "../components/Texto";
import CartaoArtigo from "../components/CartaoArtigo";
import NaoEncontrada from "./NaoEncontrada";

export default function ArtigoPagina() {
  const { slug } = useParams();
  const artigo = artigos.find((a) => a.slug === slug);
  if (!artigo) return <NaoEncontrada />;

  return (
    <PaginaBase chapeu="Artigo" titulo={artigo.titulo} desenho={artigo.desenho} voltar={{ para: "/conteudos", rotulo: "Todos os conteúdos" }}>
      <div className="bg-creme py-16 lg:py-20">
        <div className="container-site max-w-[48rem]!">
          <div className="mb-10 flex items-center gap-4 border-b border-linha pb-6">
            <img src={clinic.foto} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover object-top" />
            <p className="m-0 text-[14.5px] leading-snug text-suave">
              <strong className="block text-mata">Psicóloga {clinic.nome}</strong>
              {clinic.crp}
            </p>
          </div>
          <div className="text-[18px]">
            <Texto corpo={artigo.corpo} />
          </div>
          <Convite mensagem={mensagens.artigo} nomeEvento="whatsapp_artigo" />
        </div>
      </div>
      <section className="bg-papel py-16" aria-labelledby="t-mais">
        <div className="container-site">
          <h2 id="t-mais" className="mt-0 mb-8 text-[2rem]">Continue lendo</h2>
          <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {artigos
              .filter((a) => a.slug !== artigo.slug)
              .slice(0, 3)
              .map((a) => (
                <li key={a.slug}>
                  <CartaoArtigo artigo={a} />
                </li>
              ))}
          </ul>
        </div>
      </section>
    </PaginaBase>
  );
}

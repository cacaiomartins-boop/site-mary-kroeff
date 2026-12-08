import { clinic } from "../data/clinic";
import { artigos } from "../lib/artigos";
import PaginaBase from "../components/PaginaBase";
import CartaoArtigo from "../components/CartaoArtigo";
import VideoLeve from "../components/VideoLeve";
import Desenho from "../components/art/Desenho";
import { IconeInsta } from "../components/Icones";

export default function ConteudosPagina() {
  return (
    <PaginaBase
      chapeu="Conteúdos"
      titulo="Artigos e vídeos"
      intro="Textos curtos para entender melhor o que você sente. Eles informam, mas não substituem uma conversa."
      desenho="ondas"
    >
      <section className="bg-creme py-16 lg:py-20" aria-labelledby="t-artigos">
        <div className="container-site">
          <h2 id="t-artigos" className="mt-0 mb-8 text-[2.2rem]">Artigos</h2>
          <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {artigos.map((a) => (
              <li key={a.slug}>
                <CartaoArtigo artigo={a} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="videos" className="bg-papel py-16 lg:py-20" aria-labelledby="t-videos">
        <div className="container-site">
          <h2 id="t-videos" className="mt-0 mb-8 text-[2.2rem]">Vídeos</h2>
          {clinic.videos.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2">
              {clinic.videos.map((v) => (
                <VideoLeve key={v.id} id={v.id} titulo={v.titulo} />
              ))}
            </div>
          ) : (
            <div className="cartao grid items-center gap-6 p-8 text-center sm:grid-cols-[auto_1fr_auto] sm:text-left">
              <Desenho nome="passaros" animar={false} className="mx-auto h-24 w-32 text-musgo" />
              <p className="m-0 max-w-[34rem] text-suave">
                Os primeiros vídeos estão a caminho. Enquanto isso, dá para acompanhar as novidades no Instagram.
              </p>
              <a className="botao botao-linha" href={clinic.instagram} target="_blank" rel="noopener noreferrer">
                <IconeInsta /> {clinic.instagramArroba}
              </a>
            </div>
          )}
          {clinic.youtube && (
            <a className="link-fio mt-8" href={clinic.youtube} target="_blank" rel="noopener noreferrer">
              Ver o canal no YouTube
            </a>
          )}
        </div>
      </section>
    </PaginaBase>
  );
}

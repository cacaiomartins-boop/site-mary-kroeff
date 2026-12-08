import { useRef } from "react";
import { Link } from "react-router";
import { clinic } from "../../data/clinic";
import { artigos } from "../../lib/artigos";
import { useRevelar } from "../../motion/useRevelar";
import Encaixe from "../Encaixe";
import CartaoArtigo from "../CartaoArtigo";
import { IconeInsta, IconeSeta } from "../Icones";

export default function Conteudos() {
  const raiz = useRef<HTMLElement>(null);
  useRevelar(raiz);
  return (
    <section ref={raiz} id="conteudos" className="secao fit-section overflow-hidden bg-creme">
      <Encaixe>
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="chapeu m-0" data-reveal="">Conteúdos</p>
              <h2 className="titulo mt-4 mb-0" data-titulo="">
                Para cuidar de você <em>entre um dia e outro.</em>
              </h2>
            </div>
            <Link to="/conteudos" className="link-fio" data-reveal="">
              Ver todos os artigos e vídeos <IconeSeta />
            </Link>
          </div>

          <ul className="m-0 mt-10 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {artigos.slice(0, 4).map((a, i) => (
              <li key={a.slug} data-reveal={i * 0.1}>
                <CartaoArtigo artigo={a} />
              </li>
            ))}
          </ul>

          <a
            href={clinic.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-full border border-linha bg-papel px-7 py-4 text-mata transition-colors hover:border-musgo max-sm:rounded-3xl"
            data-reveal=""
          >
            <span className="flex items-center gap-4">
              <IconeInsta className="h-7 w-7" />
              <span className="font-serif text-[21px] italic">Acompanhe também no Instagram</span>
            </span>
            <span className="flex items-center gap-2 text-[14px] font-semibold">
              {clinic.instagramArroba} <IconeSeta />
            </span>
          </a>
        </div>
      </Encaixe>
    </section>
  );
}

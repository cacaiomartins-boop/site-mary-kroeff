import { useRef } from "react";
import { Link } from "react-router";
import { abordagem } from "../../data/clinic";
import { useRevelar } from "../../motion/useRevelar";
import Encaixe from "../Encaixe";
import Desenho from "../art/Desenho";
import { IconeSeta } from "../Icones";

export default function Abordagem() {
  const raiz = useRef<HTMLElement>(null);
  useRevelar(raiz);
  return (
    <section ref={raiz} id="terapia" className="secao fit-section overflow-hidden bg-creme">
      <Encaixe>
        <div className="container-site">
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <p className="chapeu m-0" data-reveal="">{abordagem.chapeu}</p>
              <h2 className="titulo mt-4 mb-0" data-titulo="">
                {abordagem.titulo[0]}
                <em>{abordagem.titulo[1]}</em>
              </h2>
            </div>
            <p className="m-0 text-suave" data-reveal="">{abordagem.texto}</p>
          </div>

          <ol className="m-0 mt-12 grid list-none gap-5 p-0 md:grid-cols-3">
            {abordagem.passos.map((p, i) => (
              <li key={p.nome} className="rounded-[28px] border border-linha bg-papel px-8 pt-8 pb-9 text-center" data-reveal={i * 0.12}>
                <Desenho nome={p.desenho} className="mx-auto h-36 w-full text-musgo" />
                <h3 className="mt-5 mb-2 text-[28px]">{p.nome}</h3>
                <p className="m-0 text-[15.5px] text-suave">{p.texto}</p>
              </li>
            ))}
          </ol>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-5" data-reveal="">
            <p className="m-0 max-w-[36rem] text-[14px] text-suave">{abordagem.nota}</p>
            <Link to="/terapia-para-ansiedade" className="link-fio">
              Como funciona a terapia para ansiedade <IconeSeta />
            </Link>
          </div>
        </div>
      </Encaixe>
    </section>
  );
}

import { useRef } from "react";
import { etapas, mensagens } from "../../data/clinic";
import { gsap, useGSAP, comMovimento } from "../../motion/gsap";
import { useRevelar } from "../../motion/useRevelar";
import Encaixe from "../Encaixe";
import { BotaoWhats } from "../Botoes";

// caminho ondulado que passa pelo centro das quatro etapas
const CAMINHO = "M0 62 C 60 62, 80 22, 150 22 C 250 22, 350 102, 450 102 C 550 102, 650 22, 750 22 C 850 22, 950 102, 1050 102 C 1120 102, 1150 62, 1200 62";
const ALTURAS = [22, 102, 22, 102];

export default function Etapas() {
  const raiz = useRef<HTMLElement>(null);
  useRevelar(raiz);

  useGSAP(
    () => {
      if (!comMovimento()) return;
      const q = gsap.utils.selector(raiz);
      const tl = gsap.timeline({ scrollTrigger: { trigger: q(".t-lista")[0], start: "top 80%", end: "bottom 62%", scrub: 0.6 } });
      tl.from(q(".t-caminho"), { drawSVG: "0%", ease: "none", duration: 4 }, 0);
      tl.from(q(".t-no"), { scale: 0, ease: "back.out(2)", duration: 0.5, stagger: 1 }, 0.3);
    },
    { scope: raiz },
  );

  return (
    <section ref={raiz} id="etapas" className="secao fit-section grao overflow-hidden bg-areia">
      <Encaixe>
        <div className="container-site relative z-10">
          <div className="text-center">
            <p className="chapeu m-0" data-reveal="">{etapas.chapeu}</p>
            <h2 className="titulo mt-4 mb-0" data-titulo="">
              {etapas.titulo[0]}
              <em>{etapas.titulo[1]}</em>
            </h2>
          </div>

          <div className="t-lista relative mt-14">
            <svg viewBox="0 0 1200 124" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-[124px] w-full text-musgo lg:block" aria-hidden="true">
              <path className="t-caminho traco" d={CAMINHO} />
            </svg>
            <ol className="relative m-0 grid list-none gap-8 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {etapas.lista.map((e, i) => (
                <li key={e.nome} className="relative text-center">
                  <div className="relative h-[84px] lg:h-[156px]">
                    <span
                      className="absolute left-1/2 block -translate-x-1/2 max-lg:top-1/2! max-lg:-translate-y-1/2 lg:-translate-y-1/2"
                      style={{ top: ALTURAS[i] }}
                    >
                      <span className="t-no grid h-14 w-14 place-items-center rounded-full border border-musgo bg-creme font-serif text-[24px] text-barro italic">
                        {i + 1}
                      </span>
                    </span>
                  </div>
                  <div data-reveal={i * 0.1}>
                    <h3 className="mt-2 mb-2 text-[25px]">{e.nome}</h3>
                    <p className="mx-auto mt-0 mb-0 max-w-[24ch] text-[15.5px] text-tinta/80">{e.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-12 text-center" data-reveal="">
            <BotaoWhats mensagem={mensagens.primeira} rotulo="Quero entender a primeira conversa" />
          </div>
        </div>
      </Encaixe>
    </section>
  );
}

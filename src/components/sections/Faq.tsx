import { useRef, useState } from "react";
import { faq } from "../../data/clinic";
import { useRevelar } from "../../motion/useRevelar";
import { ScrollTrigger } from "../../motion/gsap";
import Encaixe from "../Encaixe";

export default function Faq() {
  const raiz = useRef<HTMLElement>(null);
  const [aberta, setAberta] = useState<number | null>(0);
  useRevelar(raiz);
  const metade = Math.ceil(faq.length / 2);

  return (
    <section ref={raiz} id="duvidas" className="secao fit-section overflow-hidden bg-papel">
      <Encaixe>
        <div className="container-site">
          <div className="text-center">
            <p className="chapeu m-0" data-reveal="">Dúvidas</p>
            <h2 className="titulo mt-4 mb-0" data-titulo="">
              Perguntas <em>frequentes</em>
            </h2>
          </div>
          <div className="mt-10 grid items-start gap-x-6 lg:grid-cols-2">
            {[faq.slice(0, metade), faq.slice(metade)].map((coluna, c) => (
              <div key={c}>
                {coluna.map((f, j) => {
                  const i = c * metade + j;
                  const on = aberta === i;
                  return (
                    <div key={f.p} className="cartao mb-3 rounded-[22px]!" data-reveal={j * 0.07}>
                      <h3 className="m-0 font-sans text-[16px] font-semibold tracking-normal">
                        <button
                          type="button"
                          className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left text-mata"
                          aria-expanded={on}
                          aria-controls={`faq-${i}`}
                          onClick={() => setAberta(on ? null : i)}
                        >
                          {f.p}
                          <span className={`relative h-4 w-4 flex-none transition-transform duration-300 ${on ? "rotate-45" : ""}`} aria-hidden="true">
                            <span className="absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 bg-barro" />
                            <span className="absolute top-0 left-1/2 h-full w-[1.5px] -translate-x-1/2 bg-barro" />
                          </span>
                        </button>
                      </h3>
                      <div
                        id={`faq-${i}`}
                        className={`grid transition-[grid-template-rows,visibility] duration-500 ${on ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
                        onTransitionEnd={() => ScrollTrigger.refresh()}
                      >
                        <div className="overflow-hidden">
                          <p className="m-0 px-6 pb-5 text-[15.5px] text-suave">{f.r}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </Encaixe>
    </section>
  );
}

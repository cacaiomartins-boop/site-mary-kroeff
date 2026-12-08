import { useRef } from "react";
import { triagem } from "../../data/clinic";
import { useRevelar } from "../../motion/useRevelar";
import Encaixe from "../Encaixe";
import Triagem from "../Triagem";
import Ramo from "../art/Ramo";

export default function SecaoTriagem({ principal = false }: { principal?: boolean }) {
  const raiz = useRef<HTMLElement>(null);
  useRevelar(raiz);
  const Titulo = principal ? "h1" : "h2";
  return (
    <section ref={raiz} id="triagem" className={`secao fit-section grao overflow-hidden bg-salvia ${principal ? "min-h-[100svh] pt-28" : ""}`}>
      <Ramo a={[190, 290]} c={[170, 120]} b={[40, 14]} className="pointer-events-none absolute -right-10 -bottom-8 hidden w-56 text-musgo/50 lg:block" />
      <Encaixe>
        <div className="container-site relative z-10 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="chapeu m-0" data-reveal="">{triagem.chapeu}</p>
            <Titulo className="titulo mt-4 mb-6" data-titulo="">
              {triagem.titulo[0]}
              <em>{triagem.titulo[1]}</em>
            </Titulo>
            <p className="mt-0 mb-5 max-w-[32rem] text-tinta/85" data-reveal="">{triagem.intro}</p>
            <p className="m-0 flex max-w-[30rem] items-start gap-3 text-[14.5px] font-medium text-mata" data-reveal="0.1">
              <svg viewBox="0 0 24 24" width="22" height="22" className="mt-0.5 flex-none" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <rect x="5" y="10.5" width="14" height="10" rx="3" />
                <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
              </svg>
              {triagem.privacidade}
            </p>
          </div>
          <div data-reveal="0.12">
            <Triagem />
          </div>
        </div>
      </Encaixe>
    </section>
  );
}

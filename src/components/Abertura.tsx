import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "../motion/gsap";
import Fio, { type FioRef } from "./art/Fio";
import { folhaPath } from "./art/Ramo";
import { clinic } from "../data/clinic";

/** Abertura (1x por visita): o novelo se desembaraça, brotam folhas e surge o nome. */
export default function Abertura() {
  const [viva, setViva] = useState(true);
  const raiz = useRef<HTMLDivElement>(null);
  const fio = useRef<FioRef>(null);
  const linha = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!document.documentElement.classList.contains("intro")) setViva(false);
  }, []);

  useGSAP(
    () => {
      const doc = document.documentElement;
      if (!doc.classList.contains("intro")) return;
      const q = gsap.utils.selector(raiz);
      const estado = { calma: 0 };

      const terminar = () => {
        doc.classList.remove("intro");
        try {
          sessionStorage.setItem("mk_intro", "1");
        } catch {
          /* navegação privada */
        }
        setViva(false);
      };

      linha.current = gsap
        .timeline({ onComplete: terminar })
        .from(fio.current!.path, { drawSVG: "0%", duration: 1.1, ease: "breath" }, 0.1)
        .to(estado, { calma: 1, duration: 1.5, ease: "breath", onUpdate: () => fio.current?.calma(estado.calma) }, 0.95)
        .from(q(".broto"), { scale: 0, transformOrigin: "0px 0px", duration: 0.9, stagger: 0.1, ease: "back.out(1.6)" }, 1.9)
        .from(q(".nome"), { yPercent: 115, duration: 1 }, 1.65)
        .from(q(".sub"), { autoAlpha: 0, letterSpacing: "0.7em", duration: 1 }, 2)
        .fromTo(q(".barra"), { scaleX: 0 }, { scaleX: 1, duration: 3, ease: "power1.inOut" }, 0)
        .add(() => window.dispatchEvent(new Event("site:intro-fim")), 3.15)
        .to(raiz.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.95, ease: "power4.inOut" }, 3.1);
    },
    { scope: raiz },
  );

  if (!viva) return null;

  return (
    <div
      ref={raiz}
      className="abertura fixed inset-0 z-[100] cursor-pointer flex-col items-center justify-center bg-papel"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      onClick={() => linha.current?.timeScale(4)}
      aria-hidden="true"
    >
      <div className="relative w-[min(560px,86vw)] text-mata">
        <Fio ref={fio} className="block w-full overflow-visible" />
        <svg viewBox="0 0 600 400" className="absolute inset-0 w-full overflow-visible text-musgo">
          {[
            [250, 199, -128, 46],
            [286, 189, -52, 54],
            [330, 186, -112, 38],
          ].map(([x, y, giro, l], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${giro})`}>
              <g className="broto">
                <path d={folhaPath(l)} fill="currentColor" opacity="0.16" />
                <path className="traco" d={folhaPath(l)} />
              </g>
            </g>
          ))}
        </svg>
      </div>
      <div className="-mt-12 overflow-hidden px-4 pb-2">
        <p className="nome m-0 font-serif text-[clamp(40px,7vw,64px)] leading-[1.15] text-mata italic">{clinic.nome}</p>
      </div>
      <p className="sub m-0 text-[12px] font-semibold tracking-[0.42em] text-barro uppercase">{clinic.titulo}</p>
      <span className="mt-8 block h-px w-40 overflow-hidden bg-linha">
        <span className="barra block h-full w-full origin-left bg-mata" />
      </span>
    </div>
  );
}

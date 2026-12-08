import { useRef } from "react";
import { clinic, manifesto } from "../../data/clinic";
import { gsap, useGSAP, comMovimento } from "../../motion/gsap";
import { useRevelar } from "../../motion/useRevelar";
import Ramo from "../art/Ramo";

export default function Manifesto() {
  const raiz = useRef<HTMLElement>(null);
  useRevelar(raiz);

  useGSAP(
    () => {
      if (!comMovimento()) return;
      gsap.fromTo(
        gsap.utils.toArray(".m-palavra", raiz.current),
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: { trigger: raiz.current, start: "top 72%", end: "center 42%", scrub: 0.5 },
        },
      );
    },
    { scope: raiz },
  );

  return (
    <section ref={raiz} className="tom-escuro relative flex min-h-[88svh] items-center overflow-hidden bg-mata py-24 text-creme" data-fundo="">
      <Ramo a={[8, 292]} c={[0, 130]} b={[130, 16]} className="pointer-events-none absolute -bottom-4 -left-4 w-32 text-folha/60 md:w-52" />
      <Ramo a={[8, 292]} c={[0, 130]} b={[130, 16]} className="pointer-events-none absolute -top-4 -right-4 w-32 rotate-180 text-folha/60 md:w-52" />
      <figure className="container-site relative m-0 max-w-[62rem] text-center">
        <blockquote className="m-0 font-serif text-[clamp(1.9rem,min(4.4vw,7.6svh),3.7rem)] leading-[1.22]">
          {/* as aspas ficam coladas na primeira e na última palavra, para não sobrarem sozinhas na linha */}
          {manifesto.split(" ").map((p, i, todas) => (
            <span key={i}>
              <span className="m-palavra">
                {i === 0 && "“"}
                {p}
                {i === todas.length - 1 && "”"}
              </span>{" "}
            </span>
          ))}
        </blockquote>
        <figcaption className="mt-9 text-[12px] font-semibold tracking-[0.34em] text-pessego uppercase" data-reveal="">
          {clinic.nome}
        </figcaption>
      </figure>
    </section>
  );
}

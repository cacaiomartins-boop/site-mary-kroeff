import { useRef } from "react";
import { Link } from "react-router";
import { temas, outrosTemas, paginaTerapia, type DesenhoNome } from "../../data/clinic";
import { gsap, useGSAP, comMovimento } from "../../motion/gsap";
import { useRevelar } from "../../motion/useRevelar";
import Desenho from "../art/Desenho";
import { IconeSeta } from "../Icones";

const cartoes: { para: string; nome: string; chamada: string; desenho: DesenhoNome }[] = [
  ...temas.map((t) => ({ para: `/terapia/${t.slug}`, nome: t.nome, chamada: t.chamada, desenho: t.desenho })),
  {
    para: "/terapia-para-ansiedade",
    nome: paginaTerapia.titulo,
    chamada: "Como trabalho, as etapas do processo e o formato por vídeo.",
    desenho: "broto",
  },
];

const cores = ["bg-creme", "bg-salvia", "bg-areia", "tom-escuro bg-mata text-creme", "bg-creme"];

export default function Temas() {
  const raiz = useRef<HTMLElement>(null);
  const trilho = useRef<HTMLUListElement>(null);
  const contador = useRef<HTMLSpanElement>(null);
  useRevelar(raiz);

  useGSAP(
    () => {
      if (!comMovimento()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (min-height: 600px)", () => {
        const el = trilho.current!;
        const sobra = () => Math.max(0, el.scrollWidth - el.clientWidth);
        if (sobra() < 40) return;
        el.style.overflow = "visible";
        gsap.to(el.children, {
          x: () => -sobra(),
          ease: "none",
          scrollTrigger: {
            trigger: raiz.current,
            start: "top top",
            end: () => `+=${sobra() * 1.5}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (s) => {
              if (contador.current) contador.current.textContent = String(1 + Math.round(s.progress * (cartoes.length - 1))).padStart(2, "0");
            },
          },
        });
        return () => {
          el.style.overflow = "";
        };
      });
    },
    { scope: raiz },
  );

  return (
    <section ref={raiz} id="temas" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-papel pt-[88px] pb-6">
      <div className="container-site flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="chapeu m-0" data-reveal="">Temas de cuidado</p>
          <h2 className="titulo mt-3 mb-0 text-[clamp(2rem,min(4vw,6.6svh),3.4rem)]!" data-titulo="">
            As formas que a ansiedade pode assumir <em>na sua vida</em>
          </h2>
        </div>
        <p className="m-0 hidden font-serif text-[20px] text-suave italic xl:block" aria-hidden="true">
          <span ref={contador} className="text-[34px] text-mata">01</span> / {String(cartoes.length).padStart(2, "0")}
        </p>
      </div>

      <div className="container-site mt-7">
        <ul ref={trilho} className="rolar-x m-0 list-none gap-5 p-0 py-1">
          {cartoes.map((c, i) => (
            <li key={c.para} className="w-[min(78vw,320px)] flex-none snap-start">
              <Link
                to={c.para}
                className={`arco group flex h-[470px] flex-col items-center border border-linha px-7 pt-14 pb-7 text-center transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_40px_-30px_rgba(31,61,51,.5)] lg:h-[clamp(320px,calc(100svh-370px),450px)] ${cores[i % cores.length]}`}
              >
                <Desenho nome={c.desenho} className={`h-[38%] w-full flex-none ${cores[i % cores.length].includes("bg-mata") ? "text-salvia" : "text-musgo"}`} />
                <h3 className="mt-5 mb-2 text-[27px] leading-[1.1]">{c.nome}</h3>
                <p className={`m-0 text-[14.5px] leading-snug ${cores[i % cores.length].includes("bg-mata") ? "text-creme/85" : "text-suave"}`}>{c.chamada}</p>
                <span className="mt-auto flex items-center gap-2 pt-3 text-[14px] font-semibold transition-[gap] group-hover:gap-3.5">
                  Saiba mais <IconeSeta />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-site mt-6" data-reveal="">
        <p className="m-0 flex flex-wrap items-center gap-x-2 gap-y-2 text-[13px] text-suave">
          <span className="mr-2 font-serif text-[18px] text-mata italic">Também acompanho:</span>
          {outrosTemas.map((t) => (
            <span key={t} className="rounded-full border border-linha px-3 py-1">
              {t}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

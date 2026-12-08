import { useRef } from "react";
import { Link } from "react-router";
import { gsap, useGSAP, comMovimento, depoisDaAbertura } from "../../motion/gsap";
import { clinic, hero, mensagens } from "../../data/clinic";
import { BotaoWhats, Magnetico } from "../Botoes";
import { useAncora } from "../Cabecalho";
import { IconeSeta } from "../Icones";
import { evento } from "../../lib/wa";
import Ramo from "../art/Ramo";
import Selo from "../Selo";

export default function Hero() {
  const raiz = useRef<HTMLElement>(null);
  const ancora = useAncora();

  useGSAP(
    () => {
      if (!comMovimento()) return;
      const q = gsap.utils.selector(raiz);
      const tl = gsap
        .timeline({ paused: true })
        .from(q(".h-chapeu"), { autoAlpha: 0, y: 16, duration: 0.8 }, 0.05)
        .from(q(".h-linha"), { yPercent: 115, duration: 1.25, stagger: 0.14 }, 0.1)
        .from(q(".h-foto"), { clipPath: "inset(100% 0% 0% 0% round 999px 999px 24px 24px)", duration: 1.5, ease: "power4.inOut" }, 0)
        .from(q(".h-foto img"), { scale: 1.22, duration: 2.1 }, 0.1)
        .from(q(".h-item"), { autoAlpha: 0, y: 22, stagger: 0.1 }, 0.5)
        .from(q(".h-sublinha path"), { drawSVG: "0%", duration: 1.2, ease: "breath" }, 1.05)
        .from(q(".h-arco path"), { drawSVG: "50% 50%", duration: 1.8, ease: "breath" }, 0.45)
        .from(q(".h-ramo .traco"), { drawSVG: "0%", duration: 1.7, ease: "breath", stagger: 0.035 }, 0.55)
        .from(q(".h-cartao"), { autoAlpha: 0, scale: 0.85, y: 18, stagger: 0.14, ease: "back.out(1.5)", duration: 0.9 }, 1.1);

      const cancelar = depoisDaAbertura(() => tl.play());

      // profundidade ao rolar
      gsap.to(q(".h-camada"), {
        yPercent: -7,
        ease: "none",
        scrollTrigger: { trigger: raiz.current, start: "top top", end: "bottom top", scrub: true },
      });
      return cancelar;
    },
    { scope: raiz },
  );

  const posicoes = [
    "left-[-4%] bottom-[24%] sm:left-[-14%]",
    "right-[-4%] bottom-[36%] sm:right-[-13%]",
    "right-[0%] bottom-[5%] sm:right-[-8%]",
  ];

  return (
    <section ref={raiz} id="inicio" className="grao relative flex min-h-[100svh] items-center overflow-hidden pt-[104px] pb-14 lg:pt-[84px] lg:pb-6">
      <div className="pointer-events-none absolute top-[-18%] right-[-14%] h-[70vw] max-h-[900px] w-[70vw] max-w-[900px] rounded-full bg-[radial-gradient(closest-side,var(--color-salvia),transparent)]" />

      <div className="container-site relative z-10 grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
        <div>
          <p className="h-chapeu chapeu m-0">{hero.chapeu}</p>
          <h1 className="mt-5 mb-0 text-[clamp(2.7rem,min(6vw,10.4svh),5.6rem)] leading-[1.02]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="h-linha block">{hero.titulo1}</span>
            </span>
            <span className="-mx-[0.08em] block overflow-hidden px-[0.08em] pb-[0.24em]">
              <em className="h-linha block text-barro">
                {hero.titulo2.replace(/\s\S+\s\S+$/, "")}{" "}
                <span className="relative inline-block whitespace-nowrap">
                  {hero.titulo2.split(" ").slice(-2).join(" ")}
                  <svg className="h-sublinha absolute -bottom-[0.14em] left-0 h-[0.24em] w-full text-folha" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                    <path className="traco" style={{ strokeWidth: 2.4 }} d="M4 13 C 60 5, 120 4, 176 8 C 220 11, 262 10, 296 5" />
                  </svg>
                </span>
              </em>
            </span>
          </h1>
          <p className="h-item mt-3 mb-0 max-w-[34rem] text-[17px] text-suave lg:text-[18px]">{hero.texto}</p>
          <div className="h-item mt-7 flex flex-wrap gap-3">
            <Magnetico>
              <Link
                to="/#triagem"
                onClick={(e) => {
                  evento("triagem_inicio");
                  ancora("/#triagem")(e);
                }}
                className="botao botao-cheio"
              >
                {hero.botaoTriagem}
                <IconeSeta />
              </Link>
            </Magnetico>
            <BotaoWhats mensagem={mensagens.geral} rotulo={hero.botaoWhats} estilo="botao-linha" />
          </div>
          <p className="h-item mt-7 mb-0 flex items-center gap-3 text-[14px] text-suave">
            <span className="h-2 w-2 rounded-full bg-musgo ring-4 ring-salvia" />
            <span>
              <strong className="font-semibold text-mata">{clinic.nome}</strong> · {clinic.titulo} · {clinic.crp}
            </span>
          </p>
        </div>

        <div className="relative mx-auto aspect-[7/10] h-[min(70svh,600px)] max-w-[78vw] lg:h-[min(calc(100svh-150px),660px,52vw)]">
          <div className="h-camada absolute inset-0">
            <svg className="h-arco pointer-events-none absolute -inset-[6%] h-[112%] w-[112%] text-folha" viewBox="0 0 400 580" preserveAspectRatio="none" aria-hidden="true">
              <path className="traco" d="M14 566 V 200 C 14 96, 96 14, 200 14 C 304 14, 386 96, 386 200 V 566" />
            </svg>
            <Ramo desenhar={false} className="h-ramo balanca pointer-events-none absolute -bottom-[3%] -left-[30%] z-10 w-[38%] -scale-x-100 text-musgo" />
            <Ramo desenhar={false} a={[10, 280]} c={[180, 220]} b={[160, 20]} qtd={9} className="h-ramo pointer-events-none absolute -top-[5%] -right-[24%] w-[40%] text-folha" />
            <div className="h-foto arco absolute inset-0 overflow-hidden bg-areia shadow-[0_40px_70px_-40px_rgba(31,61,51,.55)]">
              <img
                src={clinic.foto}
                width={720}
                height={1080}
                alt={`${clinic.titulo} ${clinic.nome} sorrindo em seu consultório`}
                className="h-full w-full object-cover object-[50%_20%]"
                fetchPriority="high"
              />
            </div>
          </div>
          <div className="h-cartao absolute top-[2%] left-[-6%] z-20 w-[27%] min-w-[84px] sm:left-[-12%]">
            <Selo id="selo-hero" texto="ATENDIMENTO ONLINE • BRASIL E EXTERIOR •" />
          </div>
          {hero.cartoes.map((c, i) => (
            <div key={c.titulo} className={`h-cartao absolute z-20 ${posicoes[i]}`}>
              <div className="flutua rounded-2xl border border-linha bg-creme/95 px-4 py-2.5 shadow-[0_16px_34px_-20px_rgba(31,61,51,.5)]" style={{ animationDelay: `${i * -2.1}s` }}>
                <p className="m-0 font-serif text-[19px] leading-tight text-mata italic">{c.titulo}</p>
                <p className="m-0 max-w-[16ch] text-[11.5px] leading-snug text-suave">{c.texto}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

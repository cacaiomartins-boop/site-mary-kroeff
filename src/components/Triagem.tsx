import { useEffect, useRef, useState } from "react";
import { triagem, mensagens } from "../data/clinic";
import { linkWhats, evento } from "../lib/wa";
import { gsap, comMovimento, ScrollTrigger } from "../motion/gsap";
import { folhas, folhaPath } from "./art/Ramo";
import { IconeWhats, IconeSeta } from "./Icones";
import Desenho from "./art/Desenho";

const TOTAL = triagem.perguntas.length;
const MAX = TOTAL * (triagem.opcoes.length - 1);

/** Um ramo em que nasce uma folha a cada pergunta respondida. */
function RamoProgresso({ feitas }: { feitas: boolean[] }) {
  const a: [number, number] = [4, 40];
  const c: [number, number] = [190, 16];
  const b: [number, number] = [396, 34];
  return (
    <svg viewBox="0 0 400 64" className="block w-full overflow-visible text-musgo" aria-hidden="true">
      <path className="traco" d={`M${a} Q ${c} ${b}`} />
      {folhas(a, c, b, TOTAL, 36, 0.07, 0.94).map((f, i) => (
        <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.giro})`}>
          <path
            d={folhaPath(30)}
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.2"
            style={{
              transform: feitas[i] ? "scale(1)" : "scale(.55)",
              fillOpacity: feitas[i] ? 0.85 : 0,
              opacity: feitas[i] ? 1 : 0.4,
              transition: "transform .6s cubic-bezier(.34,1.56,.64,1), fill-opacity .5s, opacity .5s",
            }}
          />
        </g>
      ))}
    </svg>
  );
}

export default function Triagem() {
  const [passo, setPasso] = useState(-1); // -1 = início, TOTAL = resultado
  const [respostas, setRespostas] = useState<(number | null)[]>(() => Array(TOTAL).fill(null));
  const [incluir, setIncluir] = useState(false);
  const painel = useRef<HTMLDivElement>(null);
  const caixa = useRef<HTMLDivElement>(null);
  const espera = useRef(0);
  const mexeu = useRef(false);

  const pontos = respostas.reduce<number>((s, v) => s + (v ?? 0), 0);
  const resultado = triagem.resultados.find((r) => pontos <= r.ate) ?? triagem.resultados[triagem.resultados.length - 1];

  useEffect(() => () => window.clearTimeout(espera.current), []);

  useEffect(() => {
    if (!mexeu.current) return;
    painel.current?.querySelector<HTMLElement>("[data-foco]")?.focus({ preventScroll: true });
    if (comMovimento() && painel.current) {
      gsap.fromTo(painel.current.querySelectorAll("[data-entra]"), { autoAlpha: 0, x: 26 }, { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.05 });
    }
    const topo = caixa.current?.getBoundingClientRect().top ?? 0;
    if (topo < 0) caixa.current?.scrollIntoView({ block: "start" });
    ScrollTrigger.refresh();
  }, [passo]);

  const ir = (p: number) => {
    mexeu.current = true;
    setPasso(p);
  };

  const responder = (valor: number) => {
    setRespostas((r) => r.map((v, i) => (i === passo ? valor : v)));
    window.clearTimeout(espera.current);
    espera.current = window.setTimeout(() => {
      if (passo + 1 === TOTAL) evento("triagem_concluida");
      ir(passo + 1);
    }, 340);
  };

  const refazer = () => {
    setRespostas(Array(TOTAL).fill(null));
    setIncluir(false);
    ir(-1);
  };

  const mensagem = mensagens.motivo + (incluir ? ` Minha pontuação na triagem orientativa foi ${pontos} de ${MAX}.` : "");

  return (
    <div ref={caixa} className="cartao relative flex min-h-[500px] scroll-mt-24 flex-col p-6 shadow-[0_40px_70px_-50px_rgba(31,61,51,.45)] sm:p-9">
      {passo >= 0 && passo < TOTAL && <RamoProgresso feitas={respostas.map((v) => v !== null)} />}

      <div ref={painel} className="flex flex-1 flex-col" aria-live="polite">
        {passo === -1 && (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <Desenho nome="broto" animar={false} className="w-36 text-musgo" />
            <h3 className="mt-4 mb-3 text-[28px]" data-entra="">{triagem.nomeOficial}</h3>
            <p className="m-0 max-w-[30rem] text-[15.5px] text-suave" data-entra="">
              {TOTAL} perguntas, uma de cada vez. Leva cerca de dois minutos.
            </p>
            <button
              type="button"
              data-entra=""
              data-foco=""
              className="botao botao-cheio mt-7"
              onClick={() => {
                evento("triagem_inicio");
                ir(0);
              }}
            >
              Começar a triagem <IconeSeta />
            </button>
          </div>
        )}

        {passo >= 0 && passo < TOTAL && (
          <div className="flex flex-1 flex-col pt-4">
            <p className="m-0 flex items-baseline justify-between gap-4 text-[13.5px] text-suave" data-entra="">
              <span>{triagem.chamada}</span>
              <span className="font-serif text-[18px] whitespace-nowrap text-barro italic">
                {passo + 1} de {TOTAL}
              </span>
            </p>
            <h3 className="mt-4 mb-6 flex min-h-[2.2em] items-center text-[clamp(1.55rem,2.5vw,2rem)] leading-[1.15] outline-none" data-entra="" data-foco="" tabIndex={-1}>
              {triagem.perguntas[passo]}
            </h3>
            <div className="grid gap-2.5" role="group" aria-label={triagem.perguntas[passo]}>
              {triagem.opcoes.map((o, v) => {
                const marcada = respostas[passo] === v;
                return (
                  <button
                    key={o}
                    type="button"
                    data-entra=""
                    aria-pressed={marcada}
                    onClick={() => responder(v)}
                    className={`flex min-h-[52px] cursor-pointer items-center gap-4 rounded-full border px-5 text-left text-[15.5px] font-medium transition-colors ${
                      marcada ? "border-mata bg-mata text-creme" : "border-linha text-mata hover:border-musgo hover:bg-salvia/60"
                    }`}
                  >
                    <span className={`h-3 w-5 rounded-[100%_0] border ${marcada ? "border-creme bg-creme" : "border-musgo"}`} />
                    {o}
                  </button>
                );
              })}
            </div>
            <button type="button" className="mt-auto cursor-pointer self-start pt-5 text-[14px] font-semibold text-suave hover:text-mata" onClick={() => ir(passo - 1)}>
              ← Voltar
            </button>
          </div>
        )}

        {passo === TOTAL && (
          <div className="flex flex-1 flex-col">
            <div className="relative mx-auto w-[220px]" data-entra="">
              <svg viewBox="0 0 220 122" className="block w-full" aria-hidden="true">
                <path d="M16 112 A 94 94 0 0 1 204 112" fill="none" stroke="var(--color-salvia)" strokeWidth="9" strokeLinecap="round" />
                <path
                  d="M16 112 A 94 94 0 0 1 204 112"
                  fill="none"
                  stroke="var(--color-mata)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  pathLength={MAX}
                  strokeDasharray={`${pontos} ${MAX * 2}`}
                  opacity={pontos ? 1 : 0}
                />
              </svg>
              <p className="absolute inset-x-0 bottom-0 m-0 text-center font-serif leading-none text-mata">
                <span className="sr-only">Pontuação: </span>
                <span className="text-[52px]">{pontos}</span>
                <span className="text-[20px] text-suave italic"> de {MAX}</span>
              </p>
            </div>
            <h3 className="mt-5 mb-3 text-center text-[27px] outline-none" data-entra="" data-foco="" tabIndex={-1}>
              {resultado.titulo}
            </h3>
            <p className="m-0 text-[15.5px] text-suave" data-entra="">{resultado.texto}</p>
            <p className="mt-4 mb-0 rounded-2xl bg-salvia/60 px-4 py-3 text-[13.5px] leading-relaxed text-mata" data-entra="">
              {triagem.aviso}
            </p>
            <label className="mt-4 flex cursor-pointer items-center gap-3 text-[14px] text-mata" data-entra="">
              <input type="checkbox" className="h-4 w-4 accent-[var(--color-mata)]" checked={incluir} onChange={(e) => setIncluir(e.target.checked)} />
              Incluir minha pontuação na mensagem (opcional)
            </label>
            <div className="mt-5 flex flex-wrap gap-3" data-entra="">
              <a className="botao botao-cheio grow" href={linkWhats(mensagem)} target="_blank" rel="noopener noreferrer" onClick={() => evento("whatsapp_resultado")}>
                <IconeWhats />
                {pontos === 0 ? "Conversar sobre o que me trouxe até aqui" : "Falar com a Psicóloga Mary"}
              </a>
              <button type="button" className="botao botao-linha" onClick={refazer}>
                Refazer
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

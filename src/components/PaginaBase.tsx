import { useRef, type ReactNode } from "react";
import { Link } from "react-router";
import type { DesenhoNome } from "../data/clinic";
import { useRevelar } from "../motion/useRevelar";
import Desenho from "./art/Desenho";
import Ramo from "./art/Ramo";
import { BotaoWhats } from "./Botoes";

export const AVISO =
  "Conteúdo educativo: não substitui avaliação individual nem constitui diagnóstico. Em sofrimento intenso ou risco, ligue 188 (CVV) ou 192 (SAMU).";

/** Moldura das páginas internas: topo com título e desenho, depois o conteúdo. */
export default function PaginaBase({
  chapeu,
  titulo,
  intro,
  desenho,
  voltar,
  children,
}: {
  chapeu: string;
  titulo: string;
  intro?: string;
  desenho?: DesenhoNome;
  voltar?: { para: string; rotulo: string };
  children: ReactNode;
}) {
  const raiz = useRef<HTMLElement>(null);
  useRevelar(raiz);
  return (
    <article ref={raiz}>
      <header className="grao relative overflow-hidden bg-salvia pt-32 pb-14 lg:pt-40 lg:pb-20">
        <Ramo a={[190, 290]} c={[170, 120]} b={[40, 14]} className="pointer-events-none absolute -right-8 -bottom-10 w-40 text-musgo/45 lg:w-56" />
        <div className={`container-site relative z-10 grid items-center gap-8 ${desenho ? "lg:grid-cols-[1.4fr_0.6fr]" : ""}`}>
          <div className="max-w-[46rem]">
            {voltar && (
              <Link to={voltar.para} className="mb-6 block text-[14px] font-semibold text-mata hover:underline">
                ← {voltar.rotulo}
              </Link>
            )}
            <p className="chapeu m-0">{chapeu}</p>
            <h1 className="titulo mt-4 mb-0" data-titulo="">{titulo}</h1>
            {intro && (
              <p className="mt-6 mb-0 text-[18px] text-tinta/85" data-reveal="">{intro}</p>
            )}
          </div>
          {desenho && <Desenho nome={desenho} className="mx-auto hidden h-52 w-full text-mata lg:block" />}
        </div>
      </header>
      {children}
    </article>
  );
}

/** Convite no fim das páginas internas. */
export function Convite({ mensagem, nomeEvento, aviso = true }: { mensagem: string; nomeEvento?: string; aviso?: boolean }) {
  return (
    <div className="mt-12 rounded-[28px] border border-linha bg-papel p-7 text-center sm:p-10">
      <p className="m-0 font-serif text-[28px] leading-tight text-mata">
        Se algo aqui fez sentido, <em className="text-barro">vamos conversar?</em>
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <BotaoWhats mensagem={mensagem} nomeEvento={nomeEvento} rotulo="Falar com a Psicóloga Mary" />
        <Link to="/triagem" className="botao botao-linha">Fazer a triagem breve</Link>
      </div>
      {aviso && <p className="mx-auto mt-6 mb-0 max-w-[36rem] text-[13.5px] text-suave">{AVISO}</p>}
    </div>
  );
}

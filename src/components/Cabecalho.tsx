import { useEffect, useState, type MouseEvent } from "react";
import { Link, useLocation } from "react-router";
import { clinic, menu, mensagens } from "../data/clinic";
import { irPara } from "../motion/RolagemSuave";
import { linkWhats, evento } from "../lib/wa";
import Marca from "./art/Marca";

/** Link interno: na própria página inicial, rola suavemente até a seção. */
export function useAncora() {
  const { pathname } = useLocation();
  return (para: string) => (e: MouseEvent) => {
    const [rota, id] = para.split("#");
    if (id && pathname === (rota || "/")) {
      e.preventDefault();
      irPara(id);
      history.replaceState(history.state, "", `#${id}`);
    }
  };
}

export default function Cabecalho() {
  const [rolou, setRolou] = useState(false);
  const [escondido, setEscondido] = useState(false);
  const [escuro, setEscuro] = useState(false);
  const [aberto, setAberto] = useState(false);
  const { pathname } = useLocation();
  const ancora = useAncora();

  useEffect(() => {
    let anterior = window.scrollY;
    const medir = () => {
      const y = window.scrollY;
      setRolou(y > 24);
      if (Math.abs(y - anterior) > 6) {
        setEscondido(y > anterior && y > 500);
        anterior = y;
      }
      setEscuro(
        Array.from(document.querySelectorAll(".tom-escuro[data-fundo]")).some((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= 38 && r.bottom >= 38;
        }),
      );
    };
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    return () => window.removeEventListener("scroll", medir);
  }, [pathname]);

  useEffect(() => setAberto(false), [pathname]);

  const claro = escuro && !aberto;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[translate,background-color,border-color,color] duration-500 ${
          escondido && !aberto ? "-translate-y-full focus-within:translate-y-0" : ""
        } ${
          claro
            ? "border-white/10 bg-noite/85 text-creme backdrop-blur-md"
            : rolou
              ? "border-linha/80 bg-papel/90 text-mata backdrop-blur-md"
              : "border-transparent text-mata"
        }`}
      >
        <div className={`container-site flex items-center justify-between gap-4 transition-[height] duration-500 ${rolou ? "h-[64px]" : "h-[80px]"}`}>
          <Link to="/" className="flex items-center gap-3" aria-label={`${clinic.nome}, ${clinic.titulo}: início`} onClick={() => irPara("inicio")}>
            <Marca className="h-[38px] w-[38px]" />
            <span className="leading-none">
              <span className="block font-serif text-[23px] whitespace-nowrap">{clinic.nome}</span>
              <span className="mt-[3px] block text-[9.5px] font-semibold tracking-[0.4em] uppercase opacity-70">{clinic.titulo}</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-[clamp(14px,1.9vw,30px)] text-[14px] font-medium lg:flex" aria-label="Principal">
            {menu.map((m) => (
              <Link key={m.para} to={m.para} onClick={ancora(m.para)} className="whitespace-nowrap opacity-80 transition-opacity hover:opacity-100">
                {m.rotulo}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={linkWhats(mensagens.geral)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => evento("whatsapp_click")}
              className={`botao hidden min-h-[42px]! px-5! py-2! text-[14px]! sm:inline-flex ${claro ? "botao-claro" : "botao-cheio"}`}
            >
              Agendar
            </a>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-current/30 lg:hidden"
              aria-expanded={aberto}
              aria-controls="menu-movel"
              aria-label={aberto ? "Fechar menu" : "Abrir menu"}
              onClick={() => setAberto((v) => !v)}
            >
              <span className="relative block h-[10px] w-[18px]">
                <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-300 ${aberto ? "top-1 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-300 ${aberto ? "top-1 -rotate-45" : "top-2"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {aberto && (
        <div id="menu-movel" className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-papel px-7 pt-28 pb-10 lg:hidden">
          <nav className="flex flex-col" aria-label="Menu">
            {menu.map((m) => (
              <Link
                key={m.para}
                to={m.para}
                onClick={(e) => {
                  setAberto(false);
                  ancora(m.para)(e);
                }}
                className="border-b border-linha py-4 font-serif text-[30px] text-mata"
              >
                {m.rotulo}
              </Link>
            ))}
          </nav>
          <a href={linkWhats(mensagens.geral)} target="_blank" rel="noopener noreferrer" className="botao botao-cheio mt-8">
            Conversar pelo WhatsApp
          </a>
        </div>
      )}
    </>
  );
}

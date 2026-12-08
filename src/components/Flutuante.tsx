import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { mensagens } from "../data/clinic";
import { linkWhats, evento } from "../lib/wa";
import { IconeWhats } from "./Icones";

export default function Flutuante() {
  const [visivel, setVisivel] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const medir = () => {
      const noContato = document.getElementById("contato")?.getBoundingClientRect();
      const sobreContato = noContato ? noContato.top < window.innerHeight * 0.6 && noContato.bottom > 200 : false;
      setVisivel(window.scrollY > window.innerHeight * 0.7 && !sobreContato);
    };
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    return () => window.removeEventListener("scroll", medir);
  }, [pathname]);

  return (
    <a
      href={linkWhats(mensagens.geral)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => evento("whatsapp_click")}
      aria-label="Conversar pelo WhatsApp"
      tabIndex={visivel ? 0 : -1}
      className={`group fixed right-4 bottom-[calc(16px+env(safe-area-inset-bottom,0px))] z-40 flex h-[56px] items-center rounded-full bg-mata px-[15px] text-creme shadow-[0_12px_30px_-8px_rgba(20,42,35,.55)] ring-1 ring-creme/25 transition-[opacity,translate] duration-500 sm:right-6 ${
        visivel ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <IconeWhats className="h-[26px] w-[26px]" />
      <span className="max-w-0 overflow-hidden text-[14px] font-semibold whitespace-nowrap transition-[max-width,padding] duration-500 group-hover:max-w-40 group-hover:pl-3">
        Conversar
      </span>
    </a>
  );
}

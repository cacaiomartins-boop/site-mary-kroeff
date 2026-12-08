import { useRef, type ReactNode, type PointerEvent } from "react";
import { gsap, comMovimento } from "../motion/gsap";
import { linkWhats, evento } from "../lib/wa";
import { IconeWhats } from "./Icones";

/** Efeito "ímã": o botão acompanha de leve o mouse. */
export function Magnetico({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const mover = (e: PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || !comMovimento()) return;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      x: (e.clientX - r.left - r.width / 2) * 0.18,
      y: (e.clientY - r.top - r.height / 2) * 0.3,
      duration: 0.5,
      ease: "power3.out",
    });
  };
  const soltar = () => {
    if (ref.current && comMovimento()) gsap.to(ref.current, { x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.4)" });
  };
  return (
    <span ref={ref} className={`inline-flex ${className}`} onPointerMove={mover} onPointerLeave={soltar}>
      {children}
    </span>
  );
}

export function BotaoWhats({
  mensagem,
  rotulo,
  estilo = "botao-cheio",
  nomeEvento = "whatsapp_click",
}: {
  mensagem: string;
  rotulo: string;
  estilo?: "botao-cheio" | "botao-linha" | "botao-claro";
  nomeEvento?: string;
}) {
  return (
    <Magnetico>
      <a className={`botao ${estilo}`} href={linkWhats(mensagem)} target="_blank" rel="noopener noreferrer" onClick={() => evento(nomeEvento)}>
        <IconeWhats />
        {rotulo}
      </a>
    </Magnetico>
  );
}

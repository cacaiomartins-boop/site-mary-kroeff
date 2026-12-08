import { useEffect, useRef, type ReactNode } from "react";
import { ScrollTrigger } from "../motion/gsap";

/** No computador, encolhe de leve o conteúdo da seção para caber na tela. */
export default function Encaixe({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const grande = window.matchMedia("(min-width: 1024px) and (min-height: 640px)");
    let atual = 1;
    const medir = () => {
      const h = el.offsetHeight;
      const livre = window.innerHeight - 128;
      const s = grande.matches ? Math.max(0.72, Math.min(1, livre / h)) : 1;
      if (Math.abs(s - atual) < 0.004) return;
      atual = s;
      el.style.transform = s < 1 ? `scale(${s})` : "";
      el.style.marginBlock = s < 1 ? `${(-h * (1 - s)) / 2}px` : "";
      ScrollTrigger.refresh();
    };
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    window.addEventListener("resize", medir);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", medir);
    };
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

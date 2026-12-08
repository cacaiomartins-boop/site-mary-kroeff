import { useEffect } from "react";
import { useLocation } from "react-router";
import Lenis from "lenis";
import { gsap, ScrollTrigger, comMovimento } from "./gsap";

let lenis: Lenis | null = null;

export function irPara(id: string, imediato = false) {
  const el = document.getElementById(id);
  if (!el) return;
  // seções fixadas ganham um espaçador do ScrollTrigger: medimos o topo dele
  const alvo = el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
  if (lenis && !imediato) lenis.scrollTo(alvo, { duration: 1.4 });
  else {
    const y = alvo.getBoundingClientRect().top + window.scrollY;
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
  }
}

export default function RolagemSuave() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const toque = window.matchMedia("(pointer: coarse)").matches;
    if (!comMovimento() || toque) return;
    lenis = new Lenis({ duration: 1.15, wheelMultiplier: 0.95 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis?.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  useEffect(() => {
    // espera as seções fixadas serem medidas antes de pular para a âncora
    const t = window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (hash) irPara(hash.slice(1), true);
    }, 120);
    if (!hash) {
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    }
    return () => window.clearTimeout(t);
  }, [pathname, hash, key]);

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return null;
}

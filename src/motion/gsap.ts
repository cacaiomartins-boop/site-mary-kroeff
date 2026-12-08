import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, SplitText, CustomEase, useGSAP);
  CustomEase.create("silk", "0.22,1,0.36,1");
  CustomEase.create("breath", "0.45,0,0.2,1");
  gsap.defaults({ ease: "silk", duration: 1.1 });
}

/** true quando a pessoa aceita animações (decidido em public/boot.js) */
export const comMovimento = () =>
  typeof document !== "undefined" && document.documentElement.classList.contains("motion");

/** Roda a função quando a abertura terminar (ou já, se não houver abertura). */
export function depoisDaAbertura(fn: () => void) {
  if (!document.documentElement.classList.contains("intro")) {
    fn();
    return () => {};
  }
  window.addEventListener("site:intro-fim", fn, { once: true });
  return () => window.removeEventListener("site:intro-fim", fn);
}

export { gsap, ScrollTrigger, SplitText, useGSAP };

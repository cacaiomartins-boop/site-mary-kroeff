import type { RefObject } from "react";
import { gsap, SplitText, useGSAP, comMovimento } from "./gsap";

/**
 * Animações de entrada ao rolar, dentro de uma seção:
 *  data-reveal  -> sobe e aparece
 *  data-titulo  -> título entra linha por linha
 *  data-desenho -> os traços do SVG se desenham
 */
export function useRevelar(escopo: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      if (!comMovimento() || !escopo.current) return;
      const q = gsap.utils.selector(escopo);

      q<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 30,
          delay: Number(el.dataset.reveal || 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      q<HTMLElement>("[data-titulo]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "linha",
          autoSplit: true,
          onSplit: (s) =>
            gsap.from(s.lines, {
              yPercent: 112,
              stagger: 0.09,
              duration: 1.2,
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            }),
        });
      });

      q<SVGElement>("[data-desenho]").forEach((svg) => {
        gsap.from(svg.querySelectorAll(".traco"), {
          drawSVG: "0%",
          duration: 2.2,
          ease: "breath",
          stagger: 0.07,
          scrollTrigger: { trigger: svg, start: "top 88%", once: true },
        });
      });
    },
    { scope: escopo },
  );
}

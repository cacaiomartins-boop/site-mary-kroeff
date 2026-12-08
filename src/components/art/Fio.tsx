import { forwardRef, useImperativeHandle, useRef } from "react";

// O "fio": um novelo embolado que se desembaraça até virar uma linha calma.
// calma = 0 (novelo) ... 1 (linha)

const PONTOS = 520;
const L = 600;
const A = 400;

const suave = (v: number) => {
  const x = Math.min(1, Math.max(0, v));
  return x * x * (3 - 2 * x);
};

export function caminhoDoFio(calma: number) {
  let d = "";
  for (let i = 0; i <= PONTOS; i++) {
    const u = i / PONTOS;
    const t = Math.PI * 2 * u;
    const borda = Math.sin(Math.PI * u) ** 0.35; // as pontas saem do novelo
    const nx = L / 2 + 128 * borda * (0.62 * Math.sin(t * 7) + 0.4 * Math.sin(t * 12 + 1.3)) + (u - 0.5) * 520 * (1 - borda);
    const ny = A / 2 + 122 * borda * (0.6 * Math.cos(t * 8) + 0.42 * Math.sin(t * 5 + 0.6));
    const lx = 18 + u * (L - 36);
    const ly = A / 2 + 16 * Math.sin(t * 1.25 + 0.4) * Math.sin(Math.PI * u);
    // desembaraça da esquerda para a direita, como quem puxa a ponta
    const k = suave(calma * 1.75 - u * 0.75);
    d += `${i ? "L" : "M"}${(nx + (lx - nx) * k).toFixed(1)} ${(ny + (ly - ny) * k).toFixed(1)}`;
  }
  return d;
}

export type FioRef = { calma: (v: number) => void; path: SVGPathElement | null };

const Fio = forwardRef<FioRef, { inicial?: number; className?: string }>(({ inicial = 0, className = "" }, ref) => {
  const path = useRef<SVGPathElement>(null);
  useImperativeHandle(ref, () => ({
    calma: (v: number) => path.current?.setAttribute("d", caminhoDoFio(v)),
    get path() {
      return path.current;
    },
  }));
  return (
    <svg viewBox={`0 0 ${L} ${A}`} className={className} aria-hidden="true" focusable="false">
      <path ref={path} className="traco" d={caminhoDoFio(inicial)} />
    </svg>
  );
});

export default Fio;

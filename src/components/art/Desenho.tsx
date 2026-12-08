import type { ReactNode } from "react";
import type { DesenhoNome } from "../../data/clinic";
import { folhaPath } from "./Ramo";

const folha = (x: number, y: number, giro: number, l: number) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`}>
    <path d={folhaPath(l)} fill="currentColor" opacity="0.12" />
    <path className="traco" d={folhaPath(l)} />
  </g>
);

const traco = (d: string, extra?: object) => <path className="traco" d={d} {...extra} />;

function espiral() {
  let d = "";
  for (let i = 0; i <= 300; i++) {
    const t = (i / 300) * Math.PI * 7.4;
    const r = 4 + t * 2.15;
    d += `${i ? "L" : "M"}${(80 + r * Math.cos(t)).toFixed(1)} ${(76 + r * Math.sin(t) * 0.94).toFixed(1)}`;
  }
  return d;
}

const desenhos: Record<DesenhoNome, ReactNode> = {
  broto: (
    <>
      {traco("M18 132 Q 80 118 142 132")}
      {traco("M80 125 C 79 98 78 76 84 44")}
      {folha(80, 92, 208, 44)}
      {folha(81, 74, -32, 46)}
      {folha(84, 45, -78, 30)}
      <circle className="traco" cx="128" cy="34" r="13" />
      {traco("M128 12 v-7 M148 34 h7 M143 19 l5 -5 M113 19 l-5 -5")}
    </>
  ),
  encontro: (
    <>
      <circle className="traco" cx="55" cy="56" r="17" />
      {traco("M26 126 C 26 96 38 82 55 82 C 72 82 84 96 84 126")}
      <circle className="traco" cx="103" cy="66" r="14" />
      {traco("M80 126 C 82 103 90 89 103 89 C 119 89 131 103 132 126")}
      {traco("M14 126 H 146")}
      {traco("M74 26 C 70 16 84 12 85 22 C 86 12 100 16 96 26 C 93 33 85 38 85 38 C 85 38 77 33 74 26 Z")}
    </>
  ),
  espiral: <>{traco(espiral())}</>,
  pedras: (
    <>
      {traco("M30 124 C 28 108 52 102 82 103 C 114 104 134 110 131 122 C 129 134 108 136 80 136 C 52 136 31 135 30 124 Z")}
      {traco("M46 92 C 46 80 62 76 82 77 C 104 78 116 84 113 93 C 110 102 96 103 80 103 C 60 103 46 102 46 92 Z")}
      {traco("M60 65 C 60 55 70 50 83 51 C 98 52 105 58 102 66 C 99 75 90 77 80 77 C 68 77 60 74 60 65 Z")}
      {traco("M72 42 C 72 33 78 27 86 28 C 95 29 97 36 94 42 C 91 49 86 51 80 51 C 74 51 72 48 72 42 Z")}
      {traco("M86 28 C 88 20 92 15 98 12")}
      {folha(97, 13, -20, 24)}
    </>
  ),
  lua: (
    <>
      {traco("M96 20 C 64 24 46 52 56 80 C 66 108 100 118 124 100 C 98 106 74 90 72 66 C 70 46 80 28 96 20 Z")}
      {traco("M122 34 v14 M115 41 h14 M138 68 v10 M133 73 h10 M32 40 v10 M27 45 h10")}
      {traco("M14 124 q 16 -9 33 0 t 33 0 t 33 0 t 33 0")}
      {traco("M34 138 q 12 -7 23 0 t 23 0 t 23 0 t 23 0", { opacity: 0.6 })}
    </>
  ),
  lanterna: (
    <>
      <circle className="traco" cx="80" cy="66" r="34" />
      <circle className="traco" cx="80" cy="66" r="18" opacity="0.55" />
      {traco("M68 100 v14 c0 8 24 8 24 0 v-14 M70 108 h20 M73 126 h14")}
      {traco("M80 18 V 6 M122 66 h12 M26 66 h12 M110 35 l9 -9 M41 26 l9 9 M110 97 l9 9 M41 106 l9 -9")}
    </>
  ),
  passos: (
    <>
      {traco("M16 136 C 40 128 36 108 62 100 C 92 91 88 74 108 62 C 122 54 130 40 132 22", { strokeDasharray: undefined })}
      {traco("M132 22 V 6 M132 8 l 18 6 l -18 7")}
      <ellipse className="traco" cx="40" cy="106" rx="8" ry="12" transform="rotate(34 40 106)" />
      <ellipse className="traco" cx="80" cy="116" rx="8" ry="12" transform="rotate(46 80 116)" />
      <ellipse className="traco" cx="76" cy="68" rx="7" ry="10" transform="rotate(30 76 68)" />
      <ellipse className="traco" cx="112" cy="84" rx="7" ry="10" transform="rotate(38 112 84)" />
    </>
  ),
  passaros: (
    <>
      {traco("M22 78 C 36 60 54 60 62 76 C 70 58 90 52 106 66 C 92 66 76 74 64 92 C 52 78 38 74 22 78 Z")}
      {traco("M92 38 q 11 -13 22 0 q 11 -13 22 0")}
      {traco("M112 100 q 8 -9 16 0 q 8 -9 16 0", { opacity: 0.7 })}
      {traco("M16 132 C 44 118 74 142 104 128 C 120 121 134 122 146 126")}
    </>
  ),
  ondas: (
    <>
      {traco("M12 54 q 17 -22 34 0 t 34 0 t 34 0 t 34 0")}
      {traco("M12 82 q 17 -14 34 0 t 34 0 t 34 0 t 34 0", { opacity: 0.8 })}
      {traco("M12 108 q 17 -7 34 0 t 34 0 t 34 0 t 34 0", { opacity: 0.6 })}
      {traco("M12 130 h 136", { opacity: 0.45 })}
    </>
  ),
};

export default function Desenho({ nome, className = "", animar = true }: { nome: DesenhoNome; className?: string; animar?: boolean }) {
  return (
    <svg viewBox="0 0 160 150" className={className} aria-hidden="true" focusable="false" {...(animar ? { "data-desenho": "" } : {})}>
      {desenhos[nome] ?? desenhos.broto}
    </svg>
  );
}

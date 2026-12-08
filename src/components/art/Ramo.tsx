// Ramo de folhas desenhado a partir de uma curva (início, controle, fim).
type Ponto = [number, number];

const bez = (a: number, b: number, c: number, t: number) => (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t * t * c;
const der = (a: number, b: number, c: number, t: number) => 2 * (1 - t) * (b - a) + 2 * t * (c - b);
const n = (v: number) => v.toFixed(1);

export function folhas(a: Ponto, c: Ponto, b: Ponto, qtd: number, tam: number, de = 0.14, ate = 0.92) {
  return Array.from({ length: qtd }, (_, i) => {
    const t = de + ((ate - de) * i) / Math.max(qtd - 1, 1);
    const x = bez(a[0], c[0], b[0], t);
    const y = bez(a[1], c[1], b[1], t);
    const ang = (Math.atan2(der(a[1], c[1], b[1], t), der(a[0], c[0], b[0], t)) * 180) / Math.PI;
    const lado = i % 2 ? 1 : -1;
    const l = tam * (1 - t * 0.38);
    return { x, y, giro: ang + lado * 46, l };
  });
}

export const folhaPath = (l: number) =>
  `M0 0 C ${n(l * 0.2)} ${n(-l * 0.34)}, ${n(l * 0.72)} ${n(-l * 0.34)}, ${n(l)} 0 C ${n(l * 0.72)} ${n(l * 0.34)}, ${n(l * 0.2)} ${n(l * 0.34)}, 0 0 Z`;

export const nervura = (l: number) => `M${n(l * 0.08)} 0 Q ${n(l * 0.45)} ${n(-l * 0.06)}, ${n(l * 0.78)} 0`;

export default function Ramo({
  a = [10, 290],
  c = [20, 130],
  b = [150, 14],
  qtd = 11,
  tam = 52,
  largura = 200,
  altura = 300,
  preenche = true,
  className = "",
  desenhar = true,
}: {
  a?: Ponto;
  c?: Ponto;
  b?: Ponto;
  qtd?: number;
  tam?: number;
  largura?: number;
  altura?: number;
  preenche?: boolean;
  className?: string;
  desenhar?: boolean;
}) {
  return (
    <svg
      viewBox={`0 0 ${largura} ${altura}`}
      className={className}
      aria-hidden="true"
      focusable="false"
      {...(desenhar ? { "data-desenho": "" } : {})}
    >
      <path className="traco" d={`M${a} Q ${c} ${b}`} />
      {folhas(a, c, b, qtd, tam).map((f, i) => (
        <g key={i} transform={`translate(${n(f.x)} ${n(f.y)}) rotate(${n(f.giro)})`}>
          {preenche && <path d={folhaPath(f.l)} fill="currentColor" opacity="0.12" />}
          <path className="traco" d={folhaPath(f.l)} />
          <path className="traco" d={nervura(f.l)} opacity="0.55" />
        </g>
      ))}
    </svg>
  );
}

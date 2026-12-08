import { folhaPath } from "./Ramo";

const folha = (x: number, y: number, giro: number, l: number) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`}>
    <path d={folhaPath(l)} fill="var(--color-folha)" opacity="0.35" />
    <path className="traco" d={folhaPath(l)} />
  </g>
);

/** Ilustração: um cantinho tranquilo para a sessão online. */
export default function Cantinho({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 440" className={className} data-desenho="" role="img" aria-label="Desenho de um cantinho tranquilo, com janela, planta, xícara e computador">
      {/* janela em arco */}
      <path d="M150 300 V 138 C 150 78, 198 30, 260 30 C 322 30, 370 78, 370 138 V 300 Z" fill="var(--color-salvia)" opacity="0.7" />
      <path className="traco" d="M150 300 V 138 C 150 78, 198 30, 260 30 C 322 30, 370 78, 370 138 V 300" />
      <path className="traco" d="M260 30 V 300 M150 158 H 370" opacity="0.5" />
      <circle cx="312" cy="104" r="24" fill="var(--color-pessego)" opacity="0.7" />
      <circle className="traco" cx="312" cy="104" r="24" />
      <path className="traco" d="M158 262 C 200 226, 232 232, 262 258 C 294 226, 332 222, 366 246" />
      <path className="traco" d="M184 92 q 9 -10 18 0 q 9 -10 18 0 M208 120 q 6 -7 12 0 q 6 -7 12 0" />

      {/* mesa */}
      <path className="traco" d="M30 342 H 492 M64 342 V 424 M458 342 V 424" />

      {/* computador com chamada */}
      <path d="M186 238 H 336 a 8 8 0 0 1 8 8 V 330 H 178 V 246 a 8 8 0 0 1 8 -8 Z" fill="var(--color-creme)" />
      <path className="traco" d="M186 238 H 336 a 8 8 0 0 1 8 8 V 330 H 178 V 246 a 8 8 0 0 1 8 -8 Z" />
      <path className="traco" d="M158 342 L 178 330 H 344 L 366 342" />
      <circle className="traco" cx="261" cy="268" r="14" />
      <path className="traco" d="M232 318 C 232 296, 246 288, 261 288 C 276 288, 290 296, 290 318" />
      <path className="traco" d="M318 258 c -4 -8 8 -12 9 -4 c 1 -8 13 -4 9 4 c -3 5 -9 9 -9 9 c 0 0 -6 -4 -9 -9 Z" />

      {/* xícara */}
      <path d="M394 306 H 440 V 322 c 0 12 -10 20 -23 20 s -23 -8 -23 -20 Z" fill="var(--color-creme)" />
      <path className="traco" d="M394 306 H 440 V 322 c 0 12 -10 20 -23 20 s -23 -8 -23 -20 Z M440 311 c 16 -2 16 20 -2 18" />
      <path className="traco" d="M408 294 c -8 -10 8 -14 0 -26 M426 294 c -8 -10 8 -14 0 -26" />

      {/* planta */}
      <path d="M64 296 H 118 L 110 342 H 72 Z" fill="var(--color-barro)" opacity="0.55" />
      <path className="traco" d="M64 296 H 118 L 110 342 H 72 Z" />
      <path className="traco" d="M91 296 C 90 262, 88 236, 96 198 M91 296 C 84 270, 66 256, 52 246 M92 290 C 100 266, 116 252, 130 248" />
      {folha(96, 200, -86, 40)}
      {folha(92, 232, -148, 46)}
      {folha(92, 244, -30, 44)}
      {folha(54, 247, -160, 38)}
      {folha(128, 249, -18, 38)}

      {/* tapete de linha */}
      <path className="traco" d="M96 424 H 426" opacity="0.5" />
    </svg>
  );
}

// Símbolo da marca: um broto que nasce de uma volta do fio.
export default function Marca({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <path className="traco" d="M32 60 C 10 58, 3 40, 8 26 C 14 10, 33 3, 47 10 C 60 17, 63 36, 52 48 C 44 56, 32 57, 32 46 C 32 36, 32 28, 35 14" />
      <path className="traco" d="M32 38 C 22 38, 17 31, 17 25 C 26 25, 31 30, 32 38 Z" />
      <path className="traco" d="M33 30 C 41 30, 47 23, 47 17 C 39 17, 34 22, 33 30 Z" />
    </svg>
  );
}

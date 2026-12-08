import Marca from "./art/Marca";

/** Selo redondo com texto girando e o broto no centro. */
export default function Selo({ texto, id, className = "" }: { texto: string; id: string; className?: string }) {
  return (
    <div className={`grid aspect-square place-items-center rounded-full bg-creme text-mata shadow-[0_14px_36px_-14px_rgba(31,61,51,.45)] ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="gira col-start-1 row-start-1 h-full w-full">
        <path id={id} d="M60 60 m-45 0 a45 45 0 1 1 90 0 a45 45 0 1 1 -90 0" fill="none" />
        <text fill="currentColor" fontSize="9.6" fontWeight="600" letterSpacing="2.2">
          <textPath href={`#${id}`} textLength="276">
            {texto}
          </textPath>
        </text>
      </svg>
      <Marca className="col-start-1 row-start-1 h-[38%] w-[38%]" />
    </div>
  );
}

import { Link } from "react-router";
import type { Artigo } from "../lib/artigos";
import Desenho from "./art/Desenho";
import { IconeSeta } from "./Icones";

export default function CartaoArtigo({ artigo }: { artigo: Artigo }) {
  return (
    <Link
      to={`/conteudos/${artigo.slug}`}
      className="cartao group flex h-full flex-col overflow-hidden transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_40px_-30px_rgba(31,61,51,.5)]"
    >
      <div className="grid place-items-center bg-salvia/60 py-6 text-musgo">
        <Desenho nome={artigo.desenho} className="h-28 w-40" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="m-0 text-[23px] leading-[1.15]">{artigo.titulo}</h3>
        <span className="mt-auto flex items-center gap-2 pt-5 text-[14px] font-semibold text-mata transition-[gap] group-hover:gap-3.5">
          Ler artigo <IconeSeta />
        </span>
      </div>
    </Link>
  );
}

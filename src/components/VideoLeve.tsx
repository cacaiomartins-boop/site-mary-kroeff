import { useState } from "react";
import { IconePlay } from "./Icones";

/** Só carrega o YouTube quando a pessoa clica (site mais rápido e com mais privacidade). */
export default function VideoLeve({ id, titulo }: { id: string; titulo: string }) {
  const [tocar, setTocar] = useState(false);
  return (
    <figure className="m-0">
      <div className="relative aspect-video overflow-hidden rounded-3xl bg-noite">
        {tocar ? (
          <iframe
            className="absolute inset-0 h-full w-full border-0"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={titulo}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" className="group absolute inset-0 h-full w-full cursor-pointer" onClick={() => setTocar(true)} aria-label={`Assistir: ${titulo}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-85" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-creme text-mata transition-transform duration-300 group-hover:scale-110">
                <IconePlay className="h-7 w-7" />
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-[15px] text-suave">{titulo}</figcaption>
    </figure>
  );
}

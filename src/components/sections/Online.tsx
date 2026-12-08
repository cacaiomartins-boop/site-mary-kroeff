import { useRef } from "react";
import { online } from "../../data/clinic";
import { useRevelar } from "../../motion/useRevelar";
import Encaixe from "../Encaixe";
import Cantinho from "../art/Cantinho";

export default function Online() {
  const raiz = useRef<HTMLElement>(null);
  useRevelar(raiz);
  return (
    <section ref={raiz} id="online" className="secao fit-section overflow-hidden bg-papel">
      <Encaixe>
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Cantinho className="mx-auto w-full max-w-[560px] text-mata" />
          <div>
            <p className="chapeu m-0" data-reveal="">{online.chapeu}</p>
            <h2 className="titulo mt-4 mb-6" data-titulo="">
              {online.titulo[0]}
              <em>{online.titulo[1]}</em>
            </h2>
            <p className="mt-0 mb-6 text-suave" data-reveal="">{online.texto}</p>
            <ul className="m-0 list-none p-0">
              {online.itens.map((i, n) => (
                <li key={i.nome} className="border-t border-linha py-4" data-reveal={n * 0.1}>
                  <h3 className="m-0 text-[22px]">{i.nome}</h3>
                  <p className="m-0 mt-1 text-[15px] text-suave">{i.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Encaixe>
    </section>
  );
}

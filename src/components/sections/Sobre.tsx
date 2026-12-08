import { useRef } from "react";
import { clinic, sobre } from "../../data/clinic";
import { useRevelar } from "../../motion/useRevelar";
import Encaixe from "../Encaixe";
import Ramo from "../art/Ramo";
import Marca from "../art/Marca";
import VideoLeve from "../VideoLeve";

export default function Sobre() {
  const raiz = useRef<HTMLElement>(null);
  useRevelar(raiz);
  return (
    <section ref={raiz} id="sobre" className="secao fit-section overflow-hidden bg-creme">
      <Encaixe>
        <div className="container-site grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <div>
            <p className="chapeu m-0" data-reveal="">{sobre.chapeu}</p>
            <h2 className="titulo mt-4 mb-7" data-titulo="">
              {sobre.titulo[0]}
              <em>{sobre.titulo[1]}</em>
            </h2>
            {sobre.paragrafos.map((p, i) => (
              <p key={i} className="mt-0 mb-4 max-w-[40rem] text-suave" data-reveal={i * 0.08}>
                {p}
              </p>
            ))}
            <dl className="mt-8 mb-0 grid gap-x-10 sm:grid-cols-2">
              {sobre.dados.map((d, i) => (
                <div key={d.rotulo} className="border-t border-linha py-4" data-reveal={i * 0.08}>
                  <dt className="text-[11px] font-semibold tracking-[0.24em] text-barro uppercase">{d.rotulo}</dt>
                  <dd className="m-0 mt-1.5 text-[15.5px] leading-snug text-mata">{d.valor}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-[390px]" data-reveal="0.15">
            <div className="arco relative overflow-hidden bg-mata px-9 pt-24 pb-10 text-center text-creme">
              <Marca className="mx-auto h-16 w-16 text-salvia" />
              <ul className="m-0 mt-8 list-none p-0">
                {sobre.pilares.map((p, i) => (
                  <li key={p} className={`py-4 font-serif text-[25px] leading-[1.2] italic ${i ? "border-t border-white/15" : ""}`}>
                    {p}
                  </li>
                ))}
              </ul>
              <a
                href={clinic.doctoralia}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block text-[14px] font-semibold text-salvia underline underline-offset-4 hover:text-creme"
              >
                Ver meu perfil no Doctoralia
              </a>
            </div>
            <Ramo className="pointer-events-none absolute -right-12 -bottom-8 w-32 text-folha" />
          </div>
        </div>

        {clinic.videoApresentacao && (
          <div className="container-site mt-14 max-w-[56rem]" data-reveal="">
            <VideoLeve id={clinic.videoApresentacao} titulo={`Apresentação: ${clinic.nome}`} />
          </div>
        )}
      </Encaixe>
    </section>
  );
}

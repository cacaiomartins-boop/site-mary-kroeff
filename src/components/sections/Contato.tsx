import { useRef, useState, type FormEvent } from "react";
import { clinic, contato } from "../../data/clinic";
import { useRevelar } from "../../motion/useRevelar";
import { linkWhats, evento } from "../../lib/wa";
import Encaixe from "../Encaixe";
import Selo from "../Selo";
import Ramo from "../art/Ramo";
import { IconeWhats, IconeMail, IconeInsta } from "../Icones";

function Escolhas({ legenda, opcoes, valor, mudar }: { legenda: string; opcoes: string[]; valor: string; mudar: (v: string) => void }) {
  return (
    <fieldset className="m-0 border-0 p-0">
      <legend className="mb-2 text-[13px] font-semibold text-mata">{legenda}</legend>
      <div className="flex flex-wrap gap-2">
        {opcoes.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={valor === o}
            onClick={() => mudar(valor === o ? "" : o)}
            className={`min-h-[42px] cursor-pointer rounded-full border px-4 text-[14px] font-medium transition-colors ${
              valor === o ? "border-mata bg-mata text-creme" : "border-linha text-mata hover:border-musgo"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Contato() {
  const raiz = useRef<HTMLElement>(null);
  const [nome, setNome] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [lugar, setLugar] = useState("");
  useRevelar(raiz);

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // campo-armadilha: só robôs preenchem
    if (new FormData(e.currentTarget).get("empresa")) return;
    const partes = ["Olá, Mary."];
    if (nome.trim()) partes.push(`Meu nome é ${nome.trim()}.`);
    partes.push("Gostaria de entender como funciona a primeira conversa.");
    if (periodo) partes.push(`Prefiro o período da ${periodo.toLowerCase()}.`);
    if (lugar) partes.push(`${lugar}.`);
    evento("whatsapp_click");
    window.open(linkWhats(partes.join(" ")), "_blank", "noopener,noreferrer");
  };

  return (
    <section ref={raiz} id="contato" className="secao fit-section overflow-hidden bg-creme">
      <Encaixe>
        <div className="container-site">
          <div className="tom-escuro relative grid gap-10 overflow-hidden rounded-[36px] bg-mata p-6 text-creme sm:p-10 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:p-14">
            <Ramo className="pointer-events-none absolute -bottom-10 -left-6 w-44 text-folha/45" />
            <div className="relative flex flex-col">
              <p className="chapeu m-0" data-reveal="">{contato.chapeu}</p>
              <h2 className="titulo mt-4 mb-5" data-titulo="">
                {contato.titulo[0]}
                <em>{contato.titulo[1]}</em>
              </h2>
              <p className="m-0 max-w-[30rem] text-creme/85" data-reveal="">{contato.texto}</p>
              <ul className="m-0 mt-8 list-none space-y-3 p-0 text-[15px]" data-reveal="">
                <li>
                  <a className="inline-flex items-center gap-3 hover:underline" href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noopener noreferrer">
                    <IconeWhats /> {clinic.telefone}
                  </a>
                </li>
                <li>
                  <a className="inline-flex items-center gap-3 break-all hover:underline" href={`mailto:${clinic.email}`}>
                    <IconeMail /> {clinic.email}
                  </a>
                </li>
                <li>
                  <a className="inline-flex items-center gap-3 hover:underline" href={clinic.instagram} target="_blank" rel="noopener noreferrer">
                    <IconeInsta /> {clinic.instagramArroba}
                  </a>
                </li>
              </ul>
              <Selo id="selo-contato" texto="SESSÕES POR VÍDEO • COM SIGILO E ESCUTA •" className="mt-8 w-28 self-end max-lg:hidden" />
            </div>

            <form onSubmit={enviar} className="relative flex flex-col gap-5 rounded-[28px] bg-creme p-6 text-tinta sm:p-8" data-reveal="0.1">
              <label className="block">
                <span className="mb-2 block text-[13px] font-semibold text-mata">Como posso chamar você? (opcional)</span>
                <input
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  maxLength={60}
                  autoComplete="given-name"
                  placeholder="Seu primeiro nome"
                  className="h-12 w-full rounded-full border border-linha bg-papel px-5 text-[16px] text-mata placeholder:text-suave/70 focus:border-mata"
                />
              </label>
              <Escolhas legenda="Melhor período" opcoes={contato.periodos} valor={periodo} mudar={setPeriodo} />
              <Escolhas legenda="Onde você está" opcoes={contato.lugares} valor={lugar} mudar={setLugar} />
              <input type="text" name="empresa" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0" />
              <button type="submit" className="botao botao-cheio mt-1">
                <IconeWhats /> Abrir mensagem no WhatsApp
              </button>
              <p className="m-0 text-[13px] leading-relaxed text-suave">
                Nada é salvo pelo site. Não escreva aqui informações sensíveis: o resto a gente conversa com calma.
              </p>
            </form>
          </div>
        </div>
      </Encaixe>
    </section>
  );
}

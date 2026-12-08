import { Link } from "react-router";
import { paginaTerapia, etapas, temas, mensagens } from "../data/clinic";
import PaginaBase, { Convite } from "../components/PaginaBase";

export default function TerapiaAnsiedade() {
  return (
    <PaginaBase chapeu="Psicoterapia online" titulo={paginaTerapia.titulo} intro={paginaTerapia.intro} desenho="broto">
      <div className="bg-creme py-16 lg:py-20">
        <div className="container-site max-w-[52rem]!">
          <div className="prosa">
            {paginaTerapia.blocos.map((b, i) => (
              <section key={b.titulo}>
                <h2 className={i === 0 ? "mt-0!" : ""}>{b.titulo}</h2>
                <p>{b.texto}</p>
              </section>
            ))}
            <h2>Como são as etapas</h2>
            <ul>
              {etapas.lista.map((e) => (
                <li key={e.nome}>
                  <strong>{e.nome}.</strong> {e.texto}
                </li>
              ))}
            </ul>
            <h2>Temas que costumam aparecer</h2>
            <ul>
              {temas.map((t) => (
                <li key={t.slug}>
                  <Link to={`/terapia/${t.slug}`}>{t.nome}</Link>: {t.chamada}
                </li>
              ))}
            </ul>
          </div>
          <Convite mensagem={mensagens.geral} />
        </div>
      </div>
    </PaginaBase>
  );
}

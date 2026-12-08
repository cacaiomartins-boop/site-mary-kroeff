import { Link, useParams } from "react-router";
import { temas } from "../data/clinic";
import PaginaBase, { Convite } from "../components/PaginaBase";
import NaoEncontrada from "./NaoEncontrada";

export default function Tema() {
  const { slug } = useParams();
  const tema = temas.find((t) => t.slug === slug);
  if (!tema) return <NaoEncontrada />;
  const assunto = tema.titulo.split(":")[0].toLowerCase();

  return (
    <PaginaBase
      chapeu="Temas de cuidado"
      titulo={tema.titulo}
      intro={tema.intro}
      desenho={tema.desenho}
      voltar={{ para: "/#temas", rotulo: "Todos os temas" }}
    >
      <div className="bg-creme py-16 lg:py-20">
        <div className="container-site max-w-[52rem]!">
          <div className="prosa">
            <h2 className="mt-0!">Sinais que merecem atenção</h2>
            <ul>
              {tema.pontos.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <h2>Como a terapia pode ajudar</h2>
            <p>{tema.ajuda}</p>
          </div>

          <Convite mensagem={`Olá, Mary. Gostaria de conversar sobre ${assunto}.`} nomeEvento="whatsapp_tema" />

          <nav className="mt-12" aria-label="Outros temas">
            <p className="chapeu m-0">Veja também</p>
            <ul className="m-0 mt-4 flex list-none flex-wrap gap-3 p-0">
              {temas
                .filter((t) => t.slug !== tema.slug)
                .map((t) => (
                  <li key={t.slug}>
                    <Link to={`/terapia/${t.slug}`} className="botao botao-linha">{t.nome}</Link>
                  </li>
                ))}
              <li>
                <Link to="/terapia-para-ansiedade" className="botao botao-linha">Terapia para ansiedade</Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </PaginaBase>
  );
}

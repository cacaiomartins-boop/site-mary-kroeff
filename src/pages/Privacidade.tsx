import { privacidade } from "../data/clinic";
import PaginaBase from "../components/PaginaBase";

export default function Privacidade() {
  return (
    <PaginaBase chapeu="Transparência" titulo="Política de privacidade" intro={privacidade.intro}>
      <div className="bg-creme py-16 lg:py-20">
        <div className="container-site prosa max-w-[48rem]!">
          {privacidade.itens.map((i, n) => (
            <section key={i.nome}>
              <h2 className={n === 0 ? "mt-0!" : ""}>{i.nome}</h2>
              <p>{i.texto}</p>
            </section>
          ))}
        </div>
      </div>
    </PaginaBase>
  );
}

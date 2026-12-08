import { baseCientifica } from "../data/clinic";
import PaginaBase from "../components/PaginaBase";

export default function BaseCientifica() {
  return (
    <PaginaBase chapeu="Transparência" titulo="Base científica" intro={baseCientifica.intro}>
      <div className="bg-creme py-16 lg:py-20">
        <div className="container-site prosa max-w-[48rem]!">
          <ul>
            {baseCientifica.fontes.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </PaginaBase>
  );
}

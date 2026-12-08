import { Link } from "react-router";
import Desenho from "../components/art/Desenho";

export default function NaoEncontrada() {
  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center bg-papel px-6 py-28 text-center">
      <Desenho nome="espiral" animar={false} className="h-40 w-56 text-musgo" />
      <h1 className="titulo mt-6 mb-4">Esse caminho não existe.</h1>
      <p className="m-0 max-w-[30rem] text-suave">Acontece. Vamos voltar para um lugar conhecido?</p>
      <Link to="/" className="botao botao-cheio mt-8">Voltar ao início</Link>
    </section>
  );
}

import { Fragment, type ReactNode } from "react";
import { Link } from "react-router";

// Leitor simples dos artigos: parágrafos, ## subtítulo, listas com "-", **negrito** e [link](url).
function linha(texto: string): ReactNode[] {
  return texto.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((p, i) => {
    if (p.startsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
    const l = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (l) {
      return l[2].startsWith("/") ? (
        <Link key={i} to={l[2]}>
          {l[1]}
        </Link>
      ) : (
        <a key={i} href={l[2]} target="_blank" rel="noopener noreferrer">
          {l[1]}
        </a>
      );
    }
    return <Fragment key={i}>{p}</Fragment>;
  });
}

export default function Texto({ corpo }: { corpo: string }) {
  return (
    <div className="prosa">
      {corpo.split(/\n\s*\n/).map((bloco, i) => {
        const linhas = bloco.split("\n").filter(Boolean);
        if (!linhas.length) return null;
        if (linhas[0].startsWith("## ")) return <h2 key={i}>{linhas[0].slice(3)}</h2>;
        if (linhas.every((l) => l.startsWith("- ")))
          return (
            <ul key={i}>
              {linhas.map((l, j) => (
                <li key={j}>{linha(l.slice(2))}</li>
              ))}
            </ul>
          );
        return <p key={i}>{linha(linhas.join(" "))}</p>;
      })}
    </div>
  );
}

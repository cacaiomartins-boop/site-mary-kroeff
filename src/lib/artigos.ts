import type { DesenhoNome } from "../data/clinic";

export type Artigo = { slug: string; titulo: string; descricao: string; desenho: DesenhoNome; ordem: number; corpo: string };

const arquivos = import.meta.glob("../content/artigos/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

function ler(caminho: string, texto: string): Artigo {
  const limpo = texto.replace(/\r/g, "").replace(/^﻿/, "");
  const m = limpo.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta: Record<string, string> = {};
  (m?.[1] ?? "").split("\n").forEach((l) => {
    const i = l.indexOf(":");
    if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim();
  });
  const slug = caminho.split("/").pop()!.replace(/\.md$/, "");
  return {
    slug,
    titulo: meta.titulo || slug,
    descricao: meta.descricao || "",
    desenho: (meta.desenho as DesenhoNome) || "broto",
    ordem: Number(meta.ordem) || 99,
    corpo: (m?.[2] ?? limpo).trim(),
  };
}

export const artigos: Artigo[] = Object.entries(arquivos)
  .map(([c, t]) => ler(c, t))
  .sort((a, b) => a.ordem - b.ordem || a.titulo.localeCompare(b.titulo));

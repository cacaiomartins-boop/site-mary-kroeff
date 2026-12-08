// Título, descrição e dados estruturados de cada página (usado no navegador e na pré-renderização).
import { clinic, temas, faq, paginaTerapia } from "../data/clinic";
import { artigos } from "./artigos";

export type Seo = { titulo: string; descricao: string; dados: object[]; indexar: boolean };

export const rotas = [
  "/",
  "/terapia-para-ansiedade",
  ...temas.map((t) => `/terapia/${t.slug}`),
  "/triagem",
  "/conteudos",
  ...artigos.map((a) => `/conteudos/${a.slug}`),
  "/base-cientifica",
  "/privacidade",
];

const endereco = (caminho: string) => `${clinic.siteUrl}${caminho}`;

const pessoa = {
  "@type": "Person",
  "@id": endereco("/#mary"),
  name: clinic.nome,
  jobTitle: "Psicóloga",
  identifier: clinic.crp,
  knowsLanguage: ["pt-BR", "es", "en"],
  sameAs: [clinic.instagram, clinic.doctoralia, clinic.youtube].filter(Boolean),
};

const servico = {
  "@type": "ProfessionalService",
  "@id": endereco("/#servico"),
  name: `Psicóloga ${clinic.nome}`,
  description: "Psicoterapia online para ansiedade, com Terapia Cognitivo-Comportamental.",
  telephone: `+${clinic.whatsapp}`,
  email: clinic.email,
  areaServed: "Atendimento online no Brasil e no exterior",
  founder: { "@id": endereco("/#mary") },
  ...(clinic.siteUrl ? { url: endereco("/"), image: endereco(clinic.foto) } : {}),
};

const grafo = (itens: object[]) => ({ "@context": "https://schema.org", "@graph": itens });

const trilha = (passos: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Início", "/"] as [string, string], ...passos].map(([name, caminho], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: endereco(caminho),
  })),
});

// o Google só aceita a trilha com endereços completos: entra quando houver domínio
const comTrilha = (passos: [string, string][]) => (clinic.siteUrl ? [grafo([trilha(passos)])] : []);

const pagina = (titulo: string, descricao: string, dados: object[] = []): Seo => ({ titulo, descricao, dados, indexar: true });

export function seoDe(caminho: string): Seo {
  const rota = caminho.length > 1 ? caminho.replace(/\/+$/, "") : caminho;

  if (rota === "/") {
    return pagina(
      "Psicóloga Online para Ansiedade | Mary Kroeff",
      "Terapia online para ansiedade com a psicóloga Mary Kroeff (CRP 07/30352). TCC e escuta acolhedora, para o Brasil e o exterior. Faça a triagem breve.",
      [
        grafo([pessoa, servico]),
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({ "@type": "Question", name: f.p, acceptedAnswer: { "@type": "Answer", text: f.r } })),
        },
      ],
    );
  }
  if (rota === "/terapia-para-ansiedade") {
    return pagina(`${paginaTerapia.titulo} | Mary Kroeff`, paginaTerapia.descricao, [
      grafo([pessoa, servico]),
      ...comTrilha([[paginaTerapia.titulo, rota]]),
    ]);
  }
  const tema = temas.find((t) => rota === `/terapia/${t.slug}`);
  if (tema) {
    return pagina(`${tema.nome}: terapia online | Mary Kroeff`, tema.descricao, [grafo([pessoa, servico]), ...comTrilha([[tema.nome, rota]])]);
  }
  if (rota === "/triagem") {
    return pagina(
      "Triagem de sintomas de ansiedade | Mary Kroeff",
      "Sete perguntas sobre os últimos 14 dias. Rastreio educativo, sem cadastro e sem guardar respostas. Não é diagnóstico.",
      comTrilha([["Triagem", rota]]),
    );
  }
  if (rota === "/conteudos") {
    return pagina(
      "Artigos sobre ansiedade | Psicóloga Mary Kroeff",
      "Textos curtos sobre ansiedade, preocupação e emoções, escritos para ajudar você a entender melhor o que sente.",
      comTrilha([["Conteúdos", rota]]),
    );
  }
  const artigo = artigos.find((a) => rota === `/conteudos/${a.slug}`);
  if (artigo) {
    return pagina(`${artigo.titulo} | Mary Kroeff`, artigo.descricao, [
      grafo([
        pessoa,
        {
          "@type": "Article",
          headline: artigo.titulo,
          description: artigo.descricao,
          inLanguage: "pt-BR",
          author: { "@id": endereco("/#mary") },
        },
      ]),
      ...comTrilha([
        ["Conteúdos", "/conteudos"],
        [artigo.titulo, rota],
      ]),
    ]);
  }
  if (rota === "/base-cientifica") {
    return pagina("Base científica | Psicóloga Mary Kroeff", "Fontes de orientação que apoiam os conteúdos educativos deste site.");
  }
  if (rota === "/privacidade") {
    return pagina("Política de privacidade | Mary Kroeff", "Como este site trata os seus dados: sem cadastro e sem armazenar as respostas da triagem.");
  }
  return { titulo: "Página não encontrada | Mary Kroeff", descricao: "Essa página não existe.", dados: [], indexar: false };
}

const escapar = (t: string) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Trecho do <head> gravado em cada página pronta. */
export function headDe(caminho: string): string {
  const s = seoDe(caminho);
  const url = clinic.siteUrl && s.indexar ? endereco(caminho) : "";
  const imagem = endereco("/img/og.jpg");
  return [
    `<title>${escapar(s.titulo)}</title>`,
    `<meta name="description" content="${escapar(s.descricao)}" />`,
    s.indexar ? "" : '<meta name="robots" content="noindex" />',
    url ? `<link rel="canonical" href="${url}" />` : "",
    url ? `<meta property="og:url" content="${url}" />` : "",
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="pt_BR" />',
    `<meta property="og:site_name" content="Psicóloga ${clinic.nome}" />`,
    `<meta property="og:title" content="${escapar(s.titulo)}" />`,
    `<meta property="og:description" content="${escapar(s.descricao)}" />`,
    `<meta property="og:image" content="${imagem}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapar(s.titulo)}" />`,
    `<meta name="twitter:description" content="${escapar(s.descricao)}" />`,
    `<meta name="twitter:image" content="${imagem}" />`,
    ...s.dados.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`),
  ]
    .filter(Boolean)
    .join("\n    ");
}

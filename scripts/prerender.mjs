// Grava o HTML pronto de cada página dentro de dist/ (para o Google e as IAs lerem sem JavaScript).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { render, rotas, headDe, clinic } from "../dist-ssr/entry-server.js";

const modelo = readFileSync("dist/index.html", "utf8");
const marcaHead = /<!--head-->[\s\S]*<!--\/head-->/;
if (!marcaHead.test(modelo) || !modelo.includes("<!--app-->")) {
  throw new Error("Marcadores <!--head--> ou <!--app--> não encontrados em dist/index.html");
}

function gravar(rota, arquivo) {
  const html = modelo.replace(marcaHead, () => headDe(rota)).replace("<!--app-->", () => render(rota));
  const destino = join("dist", arquivo);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, html);
}

for (const rota of rotas) gravar(rota, rota === "/" ? "index.html" : `${rota.slice(1)}.html`);
gravar("/404", "404.html");

let robots = "User-agent: *\nAllow: /\n";
if (clinic.siteUrl) {
  const urls = rotas.map((r) => `  <url><loc>${clinic.siteUrl}${r}</loc></url>`).join("\n");
  writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  robots += `\nSitemap: ${clinic.siteUrl}/sitemap.xml\n`;
} else {
  console.log("Aviso: sem domínio em clinic.siteUrl, sitemap e canonical não foram gerados.");
}
writeFileSync("dist/robots.txt", robots);
console.log(`Páginas prontas: ${rotas.length} + 404`);

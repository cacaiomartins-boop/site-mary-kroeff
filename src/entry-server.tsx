import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";

export { rotas, headDe } from "./lib/seo";
export { clinic } from "./data/clinic";

export const render = (url: string) =>
  renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );

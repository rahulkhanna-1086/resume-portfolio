import {
  copyFileSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";

mkdirSync("dist/.openai", { recursive: true });
copyFileSync(".openai/hosting.json", "dist/.openai/hosting.json");

mkdirSync("dist/server", { recursive: true });

const assetFiles = readdirSync("dist/assets");
const cssFile = assetFiles.find((file) => file.endsWith(".css"));
const jsFile = assetFiles.find((file) => file.endsWith(".js"));

if (!cssFile || !jsFile) {
  throw new Error("Expected Vite CSS and JavaScript assets were not found.");
}

const css = readFileSync(`dist/assets/${cssFile}`, "utf8");
const javascript = readFileSync(`dist/assets/${jsFile}`, "utf8");
const html = readFileSync("dist/index.html", "utf8")
  .replace(/<link[^>]+href="\/assets\/[^"]+\.css"[^>]*>/, `<style>${css}</style>`)
  .replace(
    /<script[^>]+src="\/assets\/[^"]+\.js"[^>]*><\/script>/,
    `<script type="module">${javascript}</script>`
  );

writeFileSync(
  "dist/server/index.js",
  `export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname !== "/" && url.pathname !== "/index.html") {
      return new Response("Not found", { status: 404 });
    }
    return new Response(${JSON.stringify(html)}, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=300"
      }
    });
  }
};
`
);

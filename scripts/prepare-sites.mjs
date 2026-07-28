import { copyFileSync, existsSync, mkdirSync } from "node:fs";

mkdirSync("dist/.openai", { recursive: true });
copyFileSync(".openai/hosting.json", "dist/.openai/hosting.json");

if (!existsSync("dist/server/index.js") && existsSync("dist/server/entry.js")) {
  copyFileSync("dist/server/entry.js", "dist/server/index.js");
}

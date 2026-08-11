// Self-hosts Monaco Editor's static assets in /public so the editor never
// depends on cdn.jsdelivr.net (the @monaco-editor/react default loader),
// which is unreachable in some network-restricted environments.
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(__dirname, "..", "node_modules", "monaco-editor", "min", "vs");
const dest = path.join(__dirname, "..", "public", "monaco-editor", "vs");

async function main() {
  if (!(await fs.stat(src).catch(() => null))) {
    console.warn("[copy-monaco-assets] monaco-editor package not found, skipping.");
    return;
  }
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.cp(src, dest, { recursive: true });
  console.log("[copy-monaco-assets] Monaco assets copied to public/monaco-editor/vs");
}

main();

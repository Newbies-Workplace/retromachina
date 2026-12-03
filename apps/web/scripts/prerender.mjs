// Injects the server-rendered public pages into the built index.html.
// Run after `vite build` and `vite build --ssr entry-prerender.tsx`.
import { readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, ".prerender");

const { render, prerenderedPaths } = await import(
  pathToFileURL(path.join(ssrDir, "entry-prerender.js")).href
);
const template = await readFile(path.join(dist, "index.html"), "utf8");
const marker = '<main id="root"></main>';

if (!template.includes(marker)) {
  throw new Error(`index.html has no ${marker}`);
}

const META = {
  "/privacy": {
    title: "Polityka prywatności | Retromachine",
    description:
      "Jak Retromachine przetwarza dane użytkowników: logowanie kontem Google, pliki cookies i prawa użytkownika.",
  },
};

// Empty shell for client-side routes (served by server.js).
await writeFile(path.join(dist, "app.html"), template);

for (const url of prerenderedPaths) {
  let html = template.replace(marker, `<main id="root">${render(url)}</main>`);
  const meta = META[url];

  if (meta) {
    html = html
      .replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`)
      .replace(
        /(<meta name="description" content=")[^"]*(")/,
        `$1${meta.description}$2`,
      )
      .replaceAll(
        'href="https://retromachine.eu/"',
        `href="https://retromachine.eu${url}"`,
      );
  }

  const file = url === "/" ? "index.html" : `${url.slice(1)}.html`;
  await writeFile(path.join(dist, file), html);
  console.log(`prerendered ${url} -> dist/${file}`);
}

await rm(ssrDir, { recursive: true, force: true });

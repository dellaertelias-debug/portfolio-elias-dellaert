// Haalt alle afbeeldingen van Webflow binnen in de map images/
// en past de paden in de HTML-bestanden aan.
// Gebruik (Node.js 18 of nieuwer):  node download-images.mjs

import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";

const root = new URL("./", import.meta.url);
const pattern = /https:\/\/cdn\.prod\.website-files\.com\/[^"]+/g;

const pages = (await readdir(root)).filter((name) => name.endsWith(".html"));
const saved = new Map();
await mkdir(new URL("images/", root), { recursive: true });

for (const page of pages) {
  const html = await readFile(new URL(page, root), "utf8");

  for (const url of new Set(html.match(pattern))) {
    if (saved.has(url)) continue;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status} bij ${url}`);

    // "6a1b..._pijl%20wit.png" wordt "pijl-wit.png"
    const original = decodeURIComponent(url.split("/").pop());
    const name = original.replace(/^[0-9a-f]{24}_/, "").replace(/[^\w.]+/g, "-").toLowerCase();
    await writeFile(new URL(`images/${name}`, root), Buffer.from(await response.arrayBuffer()));
    saved.set(url, `images/${name}`);
    console.log(`Opgeslagen: images/${name}`);
  }
}

// Pas aanpassen als alles binnen is, zodat de site nooit half werkt
for (const page of pages) {
  const file = new URL(page, root);
  const html = await readFile(file, "utf8");
  await writeFile(file, html.replace(pattern, (url) => saved.get(url)));
}

console.log(`Klaar: ${saved.size} afbeeldingen, ${pages.length} pagina's aangepast.`);

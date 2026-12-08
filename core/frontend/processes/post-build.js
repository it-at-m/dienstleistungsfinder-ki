import fs from "node:fs/promises";
import { generateLoaderJs } from "./lib/fileGenerator.js";
import path from "node:path";

const manifestUrl = new URL("../dist/src/.vite/manifest.json", import.meta.url);
const distDir = new URL("../dist/", import.meta.url);

async function loadManifest() {
  try {
    const raw = await fs.readFile(manifestUrl, "utf8");
    return JSON.parse(raw);
  } catch (error) {
    console.error("Unable to load Vite manifest", error);
    process.exit(1);
  }
}

async function generateWebcomponentLoader(manifest) {
  /**
   * Why this?
   *
   * When we build our custom web component, Vite automatically adds a
   * cache-busting mechanic to our minified JS file.
   *
   * Cache-busting ensures users get the newest version of a file, regardless
   * of browser/server/CDN caching.
   *
   * Since we use a web component, we generate a stable loader file that imports
   * the hashed entry file from the manifest.
   */

  const REQUIRED_PREFIX = "src/";
  const REQUIRED_SUFFIX = "-webcomponent.ts";

  for (const key in manifest) {
    if (key.startsWith(REQUIRED_PREFIX) && key.endsWith(REQUIRED_SUFFIX)) {
      const entrypoint = manifest[key].file;
      const fileName = path.basename(key, path.extname(key));
      const dirName = path.dirname(key);
      generateLoaderJs(entrypoint, dirName, fileName);
    }
  }
}

async function generateIndexHtml() {
  const indexUrl = new URL("index.html", distDir);
  const html = `<!doctype html>
<html lang="de">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="/src/favicon.ico" />
    <title>Dienstleistungsfinder</title>
    <script type="module" src="/loader.js"></script>
  </head>
  <body style="margin: 0; padding: 0">
    <noscript>
      <strong>JavaScript muss aktiviert sein, um diese Anwendung zu verwenden.</strong>
    </noscript>
    <dlf-search-webcomponent></dlf-search-webcomponent>
  </body>
</html>
`;

  await fs.writeFile(indexUrl, html, "utf8");
}

async function main() {
  const manifest = await loadManifest();
  await generateWebcomponentLoader(manifest);
  await generateIndexHtml();
}

await main();

/**
 * Один раз скачивает фото товаров в public/products/{id}.jpg
 * Запуск: node scripts/download-product-images.mjs
 */
import fs from "node:fs";
import path from "node:path";
import https from "node:https";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const outDir = path.join(root, "public", "products");

const items = [
  [101, "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&w=1200&q=82&fm=jpg"],
  [102, "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&w=1200&q=82&fm=jpg"],
  [103, "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&w=1200&q=82&fm=jpg"],
  [201, "https://images.unsplash.com/photo-1556911223-e250e334621c?auto=format&w=1200&q=82&fm=jpg"],
  [202, "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&w=1200&q=82&fm=jpg"],
  [301, "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&w=1200&q=82&fm=jpg"],
  [401, "https://images.unsplash.com/photo-1505693419148-de39736e4b24?auto=format&w=1200&q=82&fm=jpg"],
  [501, "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&w=1200&q=82&fm=jpg"],
  [601, "https://images.unsplash.com/photo-1602872030219-336502292084?auto=format&w=1200&q=82&fm=jpg"],
];

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; PlanetaMebel/1.0)",
          Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
        },
      },
      (res) => {
        const loc = res.headers.location;
        if (loc && (res.statusCode === 301 || res.statusCode === 302 || res.statusCode === 307)) {
          res.resume();
          return resolve(fetchUrl(new URL(loc, url).href));
        }
        if (res.statusCode !== 200) {
          res.resume();
          return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve(Buffer.concat(chunks)));
        res.on("error", reject);
      },
    );
    req.on("error", reject);
    req.setTimeout(90_000, () => {
      req.destroy();
      reject(new Error("timeout"));
    });
  });
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  let ok = 0;
  for (const [id, url] of items) {
    const dest = path.join(outDir, `${id}.jpg`);
    try {
      const buf = await fetchUrl(url);
      if (buf.length < 500) {
        throw new Error(`too small (${buf.length} bytes), likely error page`);
      }
      fs.writeFileSync(dest, buf);
      console.log("OK", id, buf.length, "bytes");
      ok++;
    } catch (e) {
      console.error("FAIL", id, e.message);
    }
  }
  console.log(`\nГотово: ${ok}/${items.length} файлов в public/products/`);
  if (ok < items.length) process.exitCode = 1;
}

main();

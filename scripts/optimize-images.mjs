// Resize originals to a sane max edge and convert to WebP, updating the manifest.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const DIR = path.resolve("public/images");
const MANIFEST = path.resolve("content/images.json");
const MAX = 2400;

const manifest = JSON.parse(await fs.readFile(MANIFEST, "utf8"));
let before = 0;
let after = 0;

for (const item of manifest) {
  const file = path.join("public", item.src);
  if (item.src.endsWith(".webp") && item.optimized) continue;
  const input = await fs.readFile(file);
  before += input.length;
  const out = await sharp(input, { failOn: "none" })
    .rotate()
    .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80, effort: 5 })
    .toBuffer({ resolveWithObject: true });
  const target = file.replace(/\.[a-z]+$/i, ".webp");
  await fs.writeFile(target, out.data);
  if (target !== file) await fs.unlink(file);
  after += out.data.length;
  item.src = item.src.replace(/\.[a-z]+$/i, ".webp");
  item.width = out.info.width;
  item.height = out.info.height;
  item.optimized = true;
}

await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`${(before / 1e6).toFixed(1)}MB -> ${(after / 1e6).toFixed(1)}MB in ${DIR}`);

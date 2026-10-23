// Shrink public/images for deployment:
//   1. drop images no page references (file + manifest entry),
//   2. re-encode the rest to a 1920px max edge, keeping whichever file is smaller,
//   3. strip harvest-only fields from the manifest (it ships in the JS bundle).
// Usage: node scripts/slim-images.mjs [--dry]
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(".");
const MANIFEST = path.join(ROOT, "content/images.json");
const MAX = 1920;
const QUALITY = 72;
const dry = process.argv.includes("--dry");

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = await Promise.all(entries.map((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])));
  return files.flat();
}

const sourceFiles = (await Promise.all(["app", "components", "content", "lib"].map((d) => walk(path.join(ROOT, d))))).flat().filter((f) => /\.(tsx?|css)$/.test(f));
const source = (await Promise.all(sourceFiles.map((f) => fs.readFile(f, "utf8")))).join("\n");

const isUsed = (slug) => [`"${slug}"`, `'${slug}'`, `\`${slug}\``, `${slug}.webp`].some((t) => source.includes(t));

const manifest = JSON.parse(await fs.readFile(MANIFEST, "utf8"));
const kept = [];
let removed = 0;
let before = 0;
let after = 0;

for (const item of manifest) {
  const slug = item.src.replace(/^\/images\//, "").replace(/\.webp$/, "");
  const file = path.join(ROOT, "public", item.src);
  const input = await fs.readFile(file);
  before += input.length;

  if (!isUsed(slug)) {
    removed++;
    if (!dry) await fs.unlink(file);
    continue;
  }

  const out = await sharp(input, { failOn: "none" })
    .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 6, smartSubsample: true })
    .toBuffer({ resolveWithObject: true });

  const smaller = out.data.length < input.length;
  const meta = smaller ? out.info : await sharp(input).metadata();
  if (smaller && !dry) await fs.writeFile(file, out.data);
  after += smaller ? out.data.length : input.length;

  kept.push({ src: item.src, alt: item.alt ?? "", width: meta.width, height: meta.height, optimized: true });
}

if (!dry) await fs.writeFile(MANIFEST, JSON.stringify(kept, null, 2) + "\n");
const mb = (n) => (n / 1048576).toFixed(1);
console.log(`${dry ? "[dry] " : ""}${manifest.length} images, ${mb(before)}MB -> ${kept.length} images, ${mb(after)}MB (${removed} unused removed)`);

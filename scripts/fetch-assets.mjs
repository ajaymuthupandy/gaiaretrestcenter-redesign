// Harvest every image referenced by the original gaiaretreatcenter.com pages.
// Usage: node scripts/fetch-assets.mjs <dir-with-saved-html>
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC_DIR = process.argv[2];
if (!SRC_DIR) throw new Error("Pass the folder containing the saved HTML pages");

const ORIGIN = "https://www.gaiaretreatcenter.com/";
const OUT = path.resolve("public/images");
const MANIFEST = path.resolve("content/images.json");
const IMG_EXT = /\.(jpe?g|png|gif|webp)$/i;

const slug = (s) =>
  s
    .replace(/\.[a-z0-9]+$/i, "")
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, " ")
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, "-")
    .slice(0, 80);

async function listHtml(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await listHtml(p)));
    else if (e.name.endsWith(".html")) out.push(p);
  }
  return out;
}

// base name -> { variants:Set, pages:Set, alt }
const found = new Map();

for (const file of await listHtml(SRC_DIR)) {
  const page = path.basename(file).replace(/\.php\.html$|\.html$/, "");
  const html = await fs.readFile(file, "utf8");
  const altBySrc = new Map();
  for (const m of html.matchAll(/<img[^>]*src="(resources\/[^"]+)"[^>]*>/gi)) {
    const alt = /alt="([^"]*)"/i.exec(m[0])?.[1]?.trim();
    if (alt) altBySrc.set(m[1], alt);
  }
  for (const m of html.matchAll(/resources\/[^"'()<>\n]+/g)) {
    let token = m[0].replace(/&amp;/g, "&").replace(/[?#].*$/, "");
    let decoded;
    try {
      decoded = decodeURIComponent(token);
    } catch {
      decoded = token;
    }
    const base = /^(resources\/.*?\.(?:jpe?g|png|gif|webp))(?:\.opt.*)?$/i.exec(decoded)?.[1];
    if (!base || base.includes("/css/") || base.includes("/images/banner")) continue;
    const entry = found.get(base) ?? { variants: new Set(), pages: new Set(), alt: "" };
    entry.variants.add(decoded);
    entry.pages.add(page);
    entry.alt ||= altBySrc.get(m[0]) ?? "";
    found.set(base, entry);
  }
}

console.log(`Found ${found.size} unique images`);
await fs.mkdir(OUT, { recursive: true });
await fs.mkdir(path.dirname(MANIFEST), { recursive: true });

const urlFor = (p) => ORIGIN + p.split("/").map(encodeURIComponent).join("/");
const area = (v) => {
  const m = /\.opt(\d+)x(\d+)/.exec(v);
  return m ? +m[1] * +m[2] : 0;
};

async function download(p) {
  const res = await fetch(urlFor(p), { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 200) return null;
  return buf;
}

const manifest = [];
const used = new Set();
const entries = [...found.entries()];
let i = 0;

async function worker() {
  while (i < entries.length) {
    const [base, info] = entries[i++];
    // original first, then variants largest-first
    const tries = [base, ...[...info.variants].filter((v) => v !== base).sort((a, b) => area(b) - area(a))];
    let buf = null;
    for (const t of tries) {
      buf = await download(t);
      if (buf) break;
    }
    if (!buf) {
      console.warn("FAILED", base);
      continue;
    }
    let name = slug(path.basename(base));
    while (used.has(name)) name += "-x";
    used.add(name);
    const ext = path.extname(base).toLowerCase().replace("jpeg", "jpg");
    const file = `${name}${ext}`;
    try {
      const meta = await sharp(buf).metadata();
      await fs.writeFile(path.join(OUT, file), buf);
      manifest.push({
        src: `/images/${file}`,
        original: base,
        alt: info.alt,
        width: meta.width,
        height: meta.height,
        pages: [...info.pages].sort(),
      });
      console.log(`ok ${file} ${meta.width}x${meta.height}`);
    } catch (e) {
      console.warn("BAD IMAGE", base, e.message);
    }
  }
}

await Promise.all(Array.from({ length: 8 }, worker));
manifest.sort((a, b) => a.src.localeCompare(b.src));
await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`Saved ${manifest.length} images -> ${MANIFEST}`);

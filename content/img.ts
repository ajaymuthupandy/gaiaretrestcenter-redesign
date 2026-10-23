import manifest from "./images.json";

export type Img = { src: string; width: number; height: number; alt: string };

type Entry = { src: string; alt: string; width: number; height: number };

const byName = new Map<string, Entry>(
  (manifest as Entry[]).map((e) => [e.src.replace(/^\/images\//, "").replace(/\.webp$/, ""), e]),
);

/** Look up a harvested image by its slug (file name without extension). */
export function img(name: string, alt?: string): Img {
  const e = byName.get(name);
  if (!e) throw new Error(`Unknown image: ${name}`);
  return { src: e.src, width: e.width, height: e.height, alt: alt ?? e.alt ?? "" };
}

/** Same as img() for paths like "/images/foo.webp" already stored in data files. */
export function imgFromSrc(src: string, alt?: string): Img {
  return img(src.replace(/^\/images\//, "").replace(/\.webp$/, ""), alt);
}
